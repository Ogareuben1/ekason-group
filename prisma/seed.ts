import { PrismaClient } from "../src/generated/prisma/client";
import { Role, Category, ListingType } from "../src/generated/prisma/enums";
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Starting database seeding...');

  // Clean existing data
  await prisma.breakingNews.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  // Create Admin User
  const admin = await prisma.user.create({
    data: {
      name: 'Ekason Admin',
      email: 'admin@ekasongroup.com',
      password: 'hashed_admin_password_placeholder',
      role: Role.ADMIN,
    },
  });
  console.log(`👤 Created Admin User: ${admin.email}`);

  // Create Sample Products
  await prisma.product.create({
    data: {
      title: 'Luxury Heights Residence',
      description: 'A modern multi-family residential estate located in a prime urban zone.',
      category: Category.REAL_ESTATE,
      listingType: ListingType.SALE,
      price: 250000000,
      location: 'Lekki Phase 1, Lagos',
      images: ['/images/sample-real-estate.jpg'],
      rating: 4.9,
    },
  });

  await prisma.product.create({
    data: {
      title: 'Serene Oasis Resort & Spa',
      description: 'An eco-friendly luxury vacation getaway featuring waterfront villas.',
      category: Category.RESORT,
      listingType: ListingType.RENT,
      price: 150000,
      location: 'Calabar, Cross River',
      images: ['/images/sample-resort.jpg'],
      rating: 4.8,
    },
  });

  await prisma.product.create({
    data: {
      title: 'Clean Water Initiative 2026',
      description: 'Providing solar-powered borehole infrastructure across rural communities.',
      category: Category.PHILANTHROPY,
      price: 0,
      impactGoal: '50 Communities Supported',
      currentImpact: '18 Communities Reached',
      images: ['/images/sample-philanthropy.jpg'],
    },
  });

  console.log('🏢 Created sample products across Real Estate, Resort, and Philanthropy.');

  // Create Breaking News Item
  await prisma.breakingNews.create({
    data: {
      title: 'Ekason Group Unveils New Sustainability Fund',
      description: 'Announcing a $10M commitment toward clean energy initiatives.',
      startDate: new Date(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      isActive: true,
      isBreaking: true,
      linkUrl: '/news/sustainability-fund',
    },
  });

  console.log('📰 Created active Breaking News item.');
  console.log('✅ Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });