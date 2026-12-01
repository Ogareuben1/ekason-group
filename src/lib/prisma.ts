import { Prisma, PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

function normalizeCategory(value: unknown): unknown {
  if (typeof value === "string") {
    return value.trim().toUpperCase().replace(/-/g, "_");
  }
  return value;
}

function normalizeCategoryFilter(filter: unknown): unknown {
  if (typeof filter === "string") {
    return normalizeCategory(filter);
  }
  if (filter && typeof filter === "object") {
    const record = filter as Record<string, unknown>;
    const updated: Record<string, unknown> = { ...record };
    if (typeof record.equals === "string") {
      updated.equals = normalizeCategory(record.equals);
    }
    if (Array.isArray(record.in)) {
      updated.in = record.in.map(normalizeCategory);
    }
    return updated;
  }
  return filter;
}

const productCategoryExtension = Prisma.defineExtension({
  name: "productCategoryNormalizer",
  query: {
    product: {
      async $allOperations(params: {
        operation: string;
        model: string;
        args: unknown;
        query: (args: unknown) => Promise<unknown>;
      }) {
        const { args, query } = params;

        if (args && typeof args === "object") {
          const mutableArgs = args as Record<string, unknown>;

          if (
            mutableArgs.where &&
            typeof mutableArgs.where === "object" &&
            "category" in mutableArgs.where
          ) {
            const whereRecord = mutableArgs.where as Record<string, unknown>;
            whereRecord.category = normalizeCategoryFilter(whereRecord.category);
          }

          if (
            mutableArgs.data &&
            typeof mutableArgs.data === "object" &&
            "category" in mutableArgs.data &&
            typeof (mutableArgs.data as Record<string, unknown>).category ===
              "string"
          ) {
            const dataRecord = mutableArgs.data as Record<string, unknown>;
            dataRecord.category = normalizeCategory(dataRecord.category);
          }
        }

        return query(args);
      },
    },
  },
});

function createExtendedClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL environment variable is not defined.");
  }

  const adapter = new PrismaPg({ connectionString });

  const basePrisma = new PrismaClient({
    adapter,
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

  return basePrisma.$extends(productCategoryExtension);
}

type ExtendedPrismaClient = ReturnType<typeof createExtendedClient>;

const globalForPrisma = globalThis as unknown as {
  prismaInstance?: ExtendedPrismaClient;
};

export const prisma: ExtendedPrismaClient =
  globalForPrisma.prismaInstance ?? createExtendedClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prismaInstance = prisma;
}