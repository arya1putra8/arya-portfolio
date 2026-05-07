"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Lightbox } from "./Lightbox";

export type WorkCardData = {
  _id: string;
  title: string;
  slug: string;
  client?: string | null;
  imageUrl: string;
  category: { title: string; slug: string; mediaType: "photo" | "video" } | null;
  isDemo?: boolean;
};

export function WorkGrid({ works }: { works: WorkCardData[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (works.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-cream/20 bg-terracotta-dark/30 p-12 text-center">
        <p className="text-cream/70">No work to show yet.</p>
      </div>
    );
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {works.map((work, i) => (
          <li key={work._id}>
            <WorkCard work={work} onOpen={() => setLightboxIndex(i)} />
          </li>
        ))}
      </ul>
      <Lightbox
        works={works}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </>
  );
}

function WorkCard({
  work,
  onOpen,
}: {
  work: WorkCardData;
  onOpen: () => void;
}) {
  const isVideo = work.category?.mediaType === "video";

  const inner = (
    <>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-terracotta-dark">
        <Image
          src={work.imageUrl}
          alt={work.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-terracotta/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {isVideo ? (
          <span className="absolute right-3 top-3 rounded-full bg-cream px-2.5 py-1 text-xs font-medium text-terracotta">
            Video
          </span>
        ) : null}
        {work.isDemo ? (
          <span className="absolute left-3 top-3 rounded-full bg-cream/20 px-2.5 py-1 text-[10px] uppercase tracking-widest text-cream backdrop-blur">
            Demo
          </span>
        ) : null}
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-cream">
            {work.title}
          </h3>
          {work.client ? (
            <p className="truncate text-xs text-cream/60">{work.client}</p>
          ) : null}
        </div>
        {work.category ? (
          <p className="shrink-0 text-xs text-cream/60">
            {work.category.title}
          </p>
        ) : null}
      </div>
    </>
  );

  if (work.isDemo) {
    return (
      <button
        type="button"
        onClick={onOpen}
        className="group block w-full text-left"
      >
        {inner}
      </button>
    );
  }

  return (
    <Link
      href={`/work/${work.slug}`}
      onClick={(e) => {
        e.preventDefault();
        onOpen();
      }}
      className="group block"
    >
      {inner}
    </Link>
  );
}
