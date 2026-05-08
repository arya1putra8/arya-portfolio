import type { MetadataRoute } from "next";

import { sanityFetch } from "@/sanity/fetch";
import { allCategoriesQuery, allWorksQuery } from "@/sanity/queries";
import type { SanityCategory, SanityWork } from "@/sanity/types";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://aryamanggala.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, works] = await Promise.all([
    sanityFetch<SanityCategory[]>(allCategoriesQuery).catch(
      () => [] as SanityCategory[],
    ),
    sanityFetch<SanityWork[]>(allWorksQuery).catch(() => [] as SanityWork[]),
  ]);

  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.8,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = (categories ?? [])
    .filter((c): c is SanityCategory & { slug: string } => Boolean(c.slug))
    .map((c) => ({
      url: `${SITE_URL}/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const workRoutes: MetadataRoute.Sitemap = (works ?? [])
    .filter((w): w is SanityWork & { slug: string } => Boolean(w.slug))
    .map((w) => ({
      url: `${SITE_URL}/work/${w.slug}`,
      lastModified: w.date ? new Date(w.date) : now,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    }));

  return [...staticRoutes, ...categoryRoutes, ...workRoutes];
}
