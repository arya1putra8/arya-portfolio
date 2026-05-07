import Image from "next/image";

import { urlFor } from "@/sanity/image";
import type { SanityGalleryImage } from "@/sanity/types";

export function Gallery({ images }: { images: SanityGalleryImage[] }) {
  if (!images || images.length === 0) return null;

  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
      {images.map((image, idx) => (
        <li
          key={image._key ?? idx}
          className={idx === 0 || idx % 5 === 0 ? "sm:col-span-2" : ""}
        >
          <figure>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-terracotta-dark">
              <Image
                src={urlFor(image).width(1600).fit("max").url()}
                alt={image.caption ?? "Portfolio image"}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {image.caption ? (
              <figcaption className="mt-2 text-sm text-cream/70">
                {image.caption}
              </figcaption>
            ) : null}
          </figure>
        </li>
      ))}
    </ul>
  );
}
