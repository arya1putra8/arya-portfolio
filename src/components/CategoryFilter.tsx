import Link from "next/link";

import type { SanityCategory } from "@/sanity/types";

export function CategoryFilter({
  categories,
  activeSlug,
}: {
  categories: SanityCategory[];
  activeSlug?: string;
}) {
  return (
    <nav className="flex flex-wrap gap-2">
      <FilterChip href="/" active={!activeSlug} label="All" />
      {categories.map((cat) => {
        if (!cat.slug || !cat.title) return null;
        return (
          <FilterChip
            key={cat._id}
            href={`/${cat.slug}`}
            active={activeSlug === cat.slug}
            label={cat.title}
          />
        );
      })}
    </nav>
  );
}

function FilterChip({
  href,
  active,
  label,
}: {
  href: string;
  active: boolean;
  label: string;
}) {
  return (
    <Link
      href={href}
      className={
        "rounded-full border px-4 py-1.5 text-sm transition-colors " +
        (active
          ? "border-cream bg-cream text-terracotta"
          : "border-cream/30 text-cream/80 hover:border-cream hover:text-cream")
      }
    >
      {label}
    </Link>
  );
}
