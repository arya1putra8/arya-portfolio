import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-ink/10">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-4 py-10 font-sans text-sm text-ink/70 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <p>
          © {new Date().getFullYear()} Arya Putra Manggala. All rights reserved.
        </p>
        <div className="flex gap-6">
          <Link
            href="https://www.instagram.com/arya1putra8/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-secondary"
          >
            Instagram
          </Link>
          <Link
            href="mailto:hello@aryamanggala.com"
            className="transition-colors hover:text-secondary"
          >
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}
