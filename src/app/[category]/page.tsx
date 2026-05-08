import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DEMO_WORKS } from "@/lib/demo-works";
import { sanityFetch } from "@/sanity/fetch";
import { urlFor } from "@/sanity/image";
import {
  allCategoriesQuery,
  categoryBySlugQuery,
  worksByCategoryQuery,
} from "@/sanity/queries";
import type { SanityCategory, SanityWork } from "@/sanity/types";

import { PageTransition } from "@/components/PageTransition";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WorkGrid, type WorkCardData } from "@/components/WorkGrid";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = await sanityFetch<SanityCategory | null>(
    categoryBySlugQuery,
    { slug },
  ).catch(() => null);

  if (!category) {
    return { title: "Not found" };
  }

  const title = category.title ?? slug;
  const description =
    category.description ??
    `${title} ${category.mediaType === "video" ? "videography" : "photography"} by Arya Putra Manggala.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
    },
    twitter: {
      title,
      description,
    },
  };
}

export async function generateStaticParams() {
  const categories = await sanityFetch<SanityCategory[]>(allCategoriesQuery);
  return (categories ?? [])
    .filter((c): c is SanityCategory & { slug: string } => Boolean(c.slug))
    .map((c) => ({ category: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;

  const [category, sanityWorks] = await Promise.all([
    sanityFetch<SanityCategory | null>(categoryBySlugQuery, { slug }),
    sanityFetch<SanityWork[]>(worksByCategoryQuery, { slug }),
  ]);

  if (!category) {
    notFound();
  }

  const works: WorkCardData[] =
    sanityWorks && sanityWorks.length > 0
      ? sanityWorks.map((w) => ({
          _id: w._id,
          title: w.title ?? "",
          slug: w.slug ?? "",
          client: w.client ?? null,
          imageUrl: w.coverImage
            ? urlFor(w.coverImage).width(800).height(1000).fit("crop").url()
            : "",
          category: w.category
            ? {
                title: w.category.title ?? "",
                slug: w.category.slug ?? "",
                mediaType: w.category.mediaType ?? "photo",
              }
            : null,
        }))
      : DEMO_WORKS.filter((w) => w.category.slug === slug).map((w) => ({
          ...w,
          isDemo: true,
        }));

  return (
    <>
      <SiteHeader />
      <PageTransition>
        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <section className="mb-10 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.2em] text-cream/60">
              {category.mediaType === "video" ? "Video" : "Photo"}
            </p>
            <h1 className="mt-3 text-5xl font-semibold tracking-tight text-cream sm:text-6xl">
              {category.title}
            </h1>
            {category.description ? (
              <p className="mt-5 max-w-xl text-base text-cream/80 sm:text-lg">
                {category.description}
              </p>
            ) : null}
          </section>

          <WorkGrid works={works} />
        </main>
      </PageTransition>
      <SiteFooter />
    </>
  );
}
