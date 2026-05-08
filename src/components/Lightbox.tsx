"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { VideoPlayer } from "./VideoPlayer";
import type { WorkCardData } from "./WorkGrid";

export function Lightbox({
  works,
  index,
  onClose,
  onIndexChange,
}: {
  works: WorkCardData[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (next: number) => void;
}) {
  const isOpen = index !== null;
  const work = isOpen ? works[index] : null;

  const next = useCallback(() => {
    if (index === null) return;
    onIndexChange((index + 1) % works.length);
  }, [index, works.length, onIndexChange]);

  const prev = useCallback(() => {
    if (index === null) return;
    onIndexChange((index - 1 + works.length) % works.length);
  }, [index, works.length, onIndexChange]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, next, prev]);

  return (
    <AnimatePresence>
      {work ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-terracotta/95 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-cream/40 text-cream backdrop-blur-md transition-colors hover:bg-cream/60 sm:right-6 sm:top-6"
          >
            <CloseIcon />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous"
            className="absolute left-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-cream/40 text-terracotta backdrop-blur-md transition-colors hover:bg-cream/60 sm:left-6"
          >
            <ArrowIcon dir="left" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next"
            className="absolute right-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-cream/40 text-terracotta backdrop-blur-md transition-colors hover:bg-cream/60 sm:right-6"
          >
            <ArrowIcon dir="right" />
          </button>

          <motion.div
            key={work._id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex flex-1 flex-col items-center justify-center px-4 py-16 sm:px-20 sm:py-12"
            onClick={(e) => e.stopPropagation()}
          >
            {work.category?.mediaType === "video" && work.videoUrl ? (
              <div className="w-full max-w-5xl">
                <VideoPlayer url={work.videoUrl} />
              </div>
            ) : (
              <LightboxImage src={work.imageUrl} alt={work.title} />
            )}

            <div className="mt-6 w-full max-w-4xl text-cream">
              <div className="flex items-baseline justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="truncate text-xl font-semibold sm:text-2xl">
                    {work.title}
                  </h2>
                  {work.client ? (
                    <p className="mt-0.5 text-sm text-cream/70">
                      {work.client}
                    </p>
                  ) : null}
                </div>
                {work.category ? (
                  <p className="shrink-0 text-xs uppercase tracking-[0.2em] text-cream/70">
                    {work.category.title}
                  </p>
                ) : null}
              </div>

              <Link
                href={`/work/${work.slug}`}
                className="mt-3 inline-flex items-center gap-2 text-sm text-cream/80 underline-offset-4 transition-colors hover:text-cream hover:underline"
                onClick={onClose}
              >
                View full project →
              </Link>
            </div>

            <p className="mt-4 text-xs text-cream/50">
              {(index ?? 0) + 1} / {works.length}
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function LightboxImage({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative max-h-[70vh] w-full max-w-4xl flex-1">
      {!loaded ? (
        <div className="absolute inset-0 flex items-center justify-center rounded-md bg-cream/10 backdrop-blur-sm">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-cream/30 border-t-cream" />
        </div>
      ) : null}
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 1024px"
        className={
          "object-contain transition-opacity duration-300 " +
          (loaded ? "opacity-100" : "opacity-0")
        }
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}

function CloseIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M3 3l12 12M15 3L3 15" />
    </svg>
  );
}

function ArrowIcon({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      style={{ transform: dir === "left" ? "scaleX(-1)" : undefined }}
    >
      <path d="M7 4l6 6-6 6" />
    </svg>
  );
}
