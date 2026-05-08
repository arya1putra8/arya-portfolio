"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const PHOTO_CATEGORIES = [
  { label: "Product", slug: "photo-product" },
  { label: "FnB", slug: "photo-fnb" },
  { label: "Prewedding & Wedding", slug: "photo-wedding" },
  { label: "Event", slug: "photo-event" },
  { label: "Sport", slug: "photo-sport" },
];

const VIDEO_CATEGORIES = [
  { label: "Event", slug: "video-event" },
  { label: "FnB", slug: "video-fnb" },
  { label: "Product", slug: "video-product" },
  { label: "Prewedding & Wedding", slug: "video-wedding" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 w-full bg-primary">
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <span className="relative block h-12 w-12 overflow-hidden rounded-full bg-secondary/10">
            <Image
              src="/user.png"
              alt="Arya Putra Manggala"
              fill
              sizes="48px"
              className="object-cover"
              priority
            />
          </span>
          <span className="font-sans text-[11px] font-extrabold leading-[1.05] tracking-[0.08em] text-ink">
            ARYA
            <br />
            PUTRA
            <br />
            MANGGALA
          </span>
        </Link>

        <nav className="hidden items-center gap-8 font-sans text-sm font-bold tracking-[0.18em] text-ink lg:flex">
          <Link href="/#about" className="transition-opacity hover:opacity-60">
            ABOUTME!
          </Link>

          <NavDropdown label="PHOTOGRAPHY" items={PHOTO_CATEGORIES} />
          <NavDropdown label="VIDEOGRAPHY" items={VIDEO_CATEGORIES} />

          <Link href="/contact" className="transition-opacity hover:opacity-60">
            CONTACT
          </Link>
          <Link
            href="https://canva.link/PORTOFOLIOARYA"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-opacity hover:opacity-60"
          >
            CV DOWNLOAD
          </Link>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={
              "block h-[2px] w-6 bg-ink transition-transform duration-300 " +
              (open ? "translate-y-[7px] rotate-45" : "")
            }
          />
          <span
            className={
              "block h-[2px] w-6 bg-ink transition-opacity duration-300 " +
              (open ? "opacity-0" : "opacity-100")
            }
          />
          <span
            className={
              "block h-[2px] w-6 bg-ink transition-transform duration-300 " +
              (open ? "-translate-y-[7px] -rotate-45" : "")
            }
          />
        </button>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
}

function NavDropdown({
  label,
  items,
}: {
  label: string;
  items: { label: string; slug: string }[];
}) {
  return (
    <div className="group relative">
      <button
        type="button"
        className="flex items-center gap-1 transition-opacity hover:opacity-60"
      >
        {label}
      </button>
      <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
        <ul className="min-w-[220px] border border-ink/10 bg-primary py-2 shadow-xl">
          {items.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/${item.slug}`}
                className="block px-5 py-2 text-xs font-bold tracking-[0.15em] text-ink transition-colors hover:bg-secondary hover:text-primary"
              >
                {item.label.toUpperCase()}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className={
        "fixed bottom-0 left-0 right-0 top-20 z-40 flex flex-col overflow-y-auto bg-primary px-6 pb-12 pt-8 transition-all duration-300 lg:hidden " +
        (open
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0")
      }
      aria-hidden={!open}
    >
      <nav className="flex flex-col gap-8 font-sans text-base font-bold tracking-[0.18em] text-ink">
        <Link
          href="/#about"
          onClick={onClose}
          className="transition-opacity hover:opacity-60"
        >
          ABOUTME!
        </Link>

        <MobileSection label="PHOTOGRAPHY" items={PHOTO_CATEGORIES} onClose={onClose} />
        <MobileSection label="VIDEOGRAPHY" items={VIDEO_CATEGORIES} onClose={onClose} />

        <Link
          href="/contact"
          onClick={onClose}
          className="transition-opacity hover:opacity-60"
        >
          CONTACT
        </Link>
        <Link
          href="https://canva.link/PORTOFOLIOARYA"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="transition-opacity hover:opacity-60"
        >
          CV DOWNLOAD
        </Link>
      </nav>
    </div>
  );
}

function MobileSection({
  label,
  items,
  onClose,
}: {
  label: string;
  items: { label: string; slug: string }[];
  onClose: () => void;
}) {
  return (
    <div>
      <p className="text-base">{label}</p>
      <ul className="mt-3 space-y-2 pl-4">
        {items.map((item) => (
          <li key={item.slug}>
            <Link
              href={`/${item.slug}`}
              onClick={onClose}
              className="block text-xs font-bold tracking-[0.15em] text-ink/70 transition-colors hover:text-secondary"
            >
              {item.label.toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
