import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ekasongroup.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/real-estate`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/resort`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/foundation`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/news`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // Once your Prisma models (e.g., News, Product) are pushed to PostgreSQL,
  // you can fetch dynamic slugs here and append them to `staticRoutes`:
  //
  // const articles = await prisma.news.findMany({ select: { slug: true, updatedAt: true } });
  // const dynamicNews: MetadataRoute.Sitemap = articles.map((item) => ({
  //   url: `${SITE_URL}/news/${item.slug}`,
  //   lastModified: item.updatedAt,
  //   changeFrequency: "weekly",
  //   priority: 0.7,
  // }));

  return [...staticRoutes];
}