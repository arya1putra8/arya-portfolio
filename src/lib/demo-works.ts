export type DemoWork = {
  _id: string;
  title: string;
  slug: string;
  client: string | null;
  imageUrl: string;
  category: {
    title: string;
    slug: string;
    mediaType: "photo" | "video";
  };
};

const u = (id: string, w = 800, h = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const DEMO_WORKS: DemoWork[] = [
  {
    _id: "demo-1",
    title: "Sohnne Coffee Shoot",
    slug: "demo",
    client: "Sohnne",
    imageUrl: u("photo-1509042239860-f550ce710b93"),
    category: { title: "Photo FnB", slug: "photo-fnb", mediaType: "photo" },
  },
  {
    _id: "demo-2",
    title: "Joyko Stationery Campaign",
    slug: "demo",
    client: "Joyko",
    imageUrl: u("photo-1583485088034-697b5bc54ccd"),
    category: {
      title: "Photo Product",
      slug: "photo-product",
      mediaType: "photo",
    },
  },
  {
    _id: "demo-3",
    title: "Riverland Burger Reels",
    slug: "demo",
    client: "Riverland",
    imageUrl: u("photo-1568901346375-23c9450c58cd"),
    category: { title: "Video FnB", slug: "video-fnb", mediaType: "video" },
  },
  {
    _id: "demo-4",
    title: "Gala Dinner Recap",
    slug: "demo",
    client: "Private Client",
    imageUrl: u("photo-1492684223066-81342ee5ff30"),
    category: {
      title: "Video Event",
      slug: "video-event",
      mediaType: "video",
    },
  },
  {
    _id: "demo-5",
    title: "Bali Wedding — Adi & Sari",
    slug: "demo",
    client: "Adi & Sari",
    imageUrl: u("photo-1519741497674-611481863552"),
    category: {
      title: "Photo Wedding",
      slug: "photo-wedding",
      mediaType: "photo",
    },
  },
  {
    _id: "demo-6",
    title: "Acaii Tea Launch",
    slug: "demo",
    client: "Acaii",
    imageUrl: u("photo-1497515114629-f71d768fd07c"),
    category: { title: "Photo FnB", slug: "photo-fnb", mediaType: "photo" },
  },
  {
    _id: "demo-7",
    title: "Bar Marathon Coverage",
    slug: "demo",
    client: "Run Jakarta",
    imageUrl: u("photo-1517649763962-0c623066013b"),
    category: {
      title: "Photo Sport",
      slug: "photo-sport",
      mediaType: "photo",
    },
  },
  {
    _id: "demo-8",
    title: "Klean Bowl Cookware",
    slug: "demo",
    client: "Klean",
    imageUrl: u("photo-1556909114-f6e7ad7d3136"),
    category: {
      title: "Photo Product",
      slug: "photo-product",
      mediaType: "photo",
    },
  },
  {
    _id: "demo-9",
    title: "Fat Duck Restaurant Opening",
    slug: "demo",
    client: "Fat Duck",
    imageUrl: u("photo-1414235077428-338989a2e8c0"),
    category: { title: "Photo Event", slug: "photo-event", mediaType: "photo" },
  },
];
