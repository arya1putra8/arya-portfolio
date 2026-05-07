import Image from "next/image";

import { PageTransition } from "@/components/PageTransition";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const revalidate = 60;

function ExperienceCard({
  image,
  title,
}: {
  image: string;
  title: string;
}) {
  return (
    <div className="relative aspect-square w-full">
      <Image
        src={image}
        alt={title}
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 90vw"
        className="object-cover"
      />
      <div className="absolute -bottom-3 left-3 right-3 bg-secondary px-4 py-2.5">
        <p className="font-sans text-[11px] font-bold tracking-[0.15em] text-primary">
          {title}
        </p>
      </div>
    </div>
  );
}

function FillText({ text }: { text: string }) {
  return (
    <svg
      viewBox="0 0 1000 220"
      preserveAspectRatio="xMidYMid meet"
      className="block w-full"
    >
      <text
        x="500"
        y="190"
        textAnchor="middle"
        textLength="1000"
        lengthAdjust="spacingAndGlyphs"
        fontFamily='Impact, "Haettenschweiler", "Arial Narrow Bold", "Oswald", sans-serif'
        fontSize="220"
        fill="currentColor"
      >
        {text}
      </text>
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
        <main>
          <section className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-[1400px] flex-col justify-center px-4 pb-16 pt-10 sm:px-6 lg:px-10">
            <h1 className="sr-only">Karyanya Manggala</h1>
            <div className="text-secondary" aria-hidden="true">
              <FillText text="KARYANYA" />
              <FillText text="MANGGALA" />
            </div>
          </section>

          <section
            id="about"
            className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-12">
              <div className="flex flex-col">
                <h2 className="font-display text-[14vw] leading-[0.88] tracking-[-0.01em] text-ink lg:text-[10.5vw]">
                  ARYA PUTRA
                  <br />
                  MANGGALA
                </h2>

                <div className="mt-auto max-w-md space-y-3 pt-12 font-sans text-[11px] font-bold uppercase leading-[1.7] tracking-[0.04em] text-ink lg:pt-20">
                  <p>Hey there! I&rsquo;m Arya Putra Manggala.</p>
                  <p>
                    I&rsquo;ve been diving deep into photography and
                    videography for 4+ years, and I&rsquo;ll admit it, I have a
                    huge crush on product and food styling. It all started with
                    a camera and a dream back in elementary school. Fast forward
                    to today, and I&rsquo;m officially living the dream:
                    &lsquo;Getting paid for my hobby.&rsquo;
                  </p>
                  <p>
                    After years of sharpening my skills at a creative agency in
                    Jakarta, I&rsquo;m ready for the next big challenge.
                    That&rsquo;s exactly why I&rsquo;ve put this portfolio
                    together. Dig in, and I hope you enjoy the view!
                  </p>
                </div>
              </div>

              <div className="relative">
                <Image
                  src="/user.png"
                  alt="Arya Putra Manggala"
                  width={800}
                  height={1100}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </section>

          <section className="bg-ink text-primary">
            <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-10">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-primary/70">
                Arya Putra Manggala
              </p>

              <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr_1fr] lg:gap-16">
                <div>
                  <p className="max-w-xs font-sans text-[11px] font-bold uppercase leading-[1.7] tracking-[0.05em] text-primary/85">
                    Years of building a craft across creative agencies and
                    personal projects &mdash; focused on product, food, and
                    event storytelling that connects with people.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
                  <ExperienceCard
                    image="/exp1.png"
                    title="KAMISTUDIO.CO | 2021-2023"
                  />
                  <ExperienceCard
                    image="/exp2.png"
                    title="RINKU | 2023-PRESENT"
                  />
                </div>

                <div>
                  <p className="font-display text-4xl tracking-[-0.01em] text-primary sm:text-5xl">
                    TOOLS
                  </p>
                  <ul className="mt-6 space-y-2 font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-primary/85">
                    <li>DaVinci Resolve</li>
                    <li>CapCut</li>
                    <li>Adobe Photoshop</li>
                    <li>Adobe Lightroom</li>
                    <li>Adobe Premiere Pro</li>
                  </ul>
                </div>
              </div>

              <div className="mt-20 text-primary" aria-hidden="true">
                <FillText text="EXPERIENCE" />
              </div>
              <h2 className="sr-only">Experience</h2>
            </div>
          </section>
        </main>
      </PageTransition>
      <SiteFooter />
    </>
  );
}
