export type SanityImage = {
  _type: "image";
  asset?: { _ref: string; _type: "reference" };
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
};

export type SanityGalleryImage = SanityImage & {
  _key: string;
  caption?: string | null;
};

export type SanityCategorySummary = {
  title: string | null;
  mediaType: "photo" | "video" | null;
  slug: string | null;
};

export type SanityCategory = {
  _id: string;
  title: string | null;
  slug: string | null;
  mediaType: "photo" | "video" | null;
  description: string | null;
  order: number | null;
};

export type SanityWork = {
  _id: string;
  title: string | null;
  slug: string | null;
  client: string | null;
  date: string | null;
  coverImage: SanityImage | null;
  description: string | null;
  category: SanityCategorySummary | null;
};

export type SanityWorkDetail = SanityWork & {
  gallery: SanityGalleryImage[] | null;
  videoUrl: string | null;
};
