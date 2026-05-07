import Link from "next/link";
import type { Metadata } from "next";

import { PageTransition } from "@/components/PageTransition";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Contact — Arya Putra Manggala",
  description:
    "Get in touch with Arya Putra Manggala — photographer & videographer based in Jakarta.",
};

const WA_NUMBER = "6285710898496";
const WA_DISPLAY = "+62 857-1089-8496";
const IG_HANDLE = "arya1putra8";
const IG_URL = "https://www.instagram.com/arya1putra8/";

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
        <main className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-ink/60">
            Contact
          </p>

          <h1
            style={{ fontSize: "clamp(80px, 14vw, 240px)" }}
            className="mt-4 font-display leading-[0.88] tracking-[-0.01em] text-secondary"
          >
            LET&rsquo;S
            <br />
            TALK.
          </h1>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <ContactCard
              label="WhatsApp"
              value={WA_DISPLAY}
              href={`https://wa.me/${WA_NUMBER}`}
            />
            <ContactCard
              label="Instagram"
              value={`@${IG_HANDLE}`}
              href={IG_URL}
            />
          </div>

          <p className="mt-12 max-w-xl font-sans text-sm leading-relaxed text-ink/80 sm:text-base">
            For collaborations, project inquiries, or just a friendly hello —
            reach out anytime. Fastest reply via WhatsApp.
          </p>
        </main>
      </PageTransition>
      <SiteFooter />
    </>
  );
}

function ContactCard({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between border border-ink/15 bg-primary px-6 py-8 transition-colors hover:border-secondary hover:bg-secondary"
    >
      <div>
        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-ink/60 transition-colors group-hover:text-primary/80">
          {label}
        </p>
        <p className="mt-2 font-sans text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-primary sm:text-3xl">
          {value}
        </p>
      </div>
      <span
        aria-hidden="true"
        className="ml-4 text-2xl text-ink transition-colors group-hover:text-primary"
      >
        →
      </span>
    </Link>
  );
}
