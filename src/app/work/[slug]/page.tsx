import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { urlFor } from "@/sanity/image";
import { sanityFetch } from "@/sanity/fetch";
import { workBySlugQuery } from "@/sanity/queries";
import type { SanityWorkDetail } from "@/sanity/types";

import { Gallery } from "@/components/Gallery";
import { PageTransition } from "@/components/PageTransition";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { VideoPlayer } from "@/components/VideoPlayer";

export const revalidate = 60;

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = await sanityFetch<SanityWorkDetail | null>(workBySlugQuery, {
    slug,
  });

  if (!work) {
    notFound();
  }

  const isVideo = work.category?.mediaType === "video";

  return (
    <>
      <SiteHeader />
      <PageTransition>
        <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="mb-8">
            {work.category ? (
              <Link
                href={`/${work.category.slug}`}
                className="text-sm uppercase tracking-[0.2em] text-cream/70 hover:text-cream"
              >
                ← {work.category.title}
              </Link>
            ) : null}
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
              {work.title}
            </h1>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-cream/70">
              {work.client ? <span>{work.client}</span> : null}
              {work.date ? (
                <span>
                  {new Date(work.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                  })}
                </span>
              ) : null}
            </div>
            {work.description ? (
              <p className="mt-4 max-w-2xl text-base text-cream/90">
                {work.description}
              </p>
            ) : null}
          </div>

          {isVideo && work.videoUrl ? (
            <VideoPlayer url={work.videoUrl} />
          ) : work.coverImage ? (
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-terracotta-dark">
              <Image
                src={urlFor(work.coverImage).width(2000).fit("max").url()}
                alt={work.title ?? ""}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          ) : null}

          {!isVideo && work.gallery && work.gallery.length > 0 ? (
            <div className="mt-6">
              <Gallery images={work.gallery} />
            </div>
          ) : null}
        </main>
      </PageTransition>
      <SiteFooter />
    </>
  );
}
