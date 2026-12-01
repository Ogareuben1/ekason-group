import type { BreakingNews, Product } from "./data";

export async function getProducts(category?: string): Promise<Product[]> {
  try {
    const url = category
      ? `/api/products?category=${encodeURIComponent(category)}`
      : "/api/products";

    const res = await fetch(url, {
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch products (status: ${res.status})`);
    }

    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error(`Failed to fetch products for category "${category}":`, err);
    return [];
  }
}

export async function getFoundationPosts(): Promise<Product[]> {
  try {
    const res = await fetch("/api/foundation", {
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch foundation posts (status: ${res.status})`);
    }

    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("Failed to fetch foundation posts:", err);
    return [];
  }
}

export async function getBreakingNews(): Promise<BreakingNews[]> {
  try {
    const res = await fetch("/api/breaking-news", {
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch breaking news (status: ${res.status})`);
    }

    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("Failed to fetch breaking news:", err);
    return [];
  }
}