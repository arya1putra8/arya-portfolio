import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId) {
  throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local");
}
if (!token) {
  throw new Error(
    `Missing SANITY_API_WRITE_TOKEN. Create one at https://www.sanity.io/manage/project/${projectId}/api/tokens (Editor role) and add to .env.local`,
  );
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2026-05-07",
  token,
  useCdn: false,
});

const categories = [
  { title: "Photo Product", slug: "photo-product", mediaType: "photo", order: 1 },
  { title: "Photo Event", slug: "photo-event", mediaType: "photo", order: 2 },
  { title: "Photo FnB", slug: "photo-fnb", mediaType: "photo", order: 3 },
  { title: "Photo Sport", slug: "photo-sport", mediaType: "photo", order: 4 },
  { title: "Photo Wedding", slug: "photo-wedding", mediaType: "photo", order: 5 },
  { title: "Video Product", slug: "video-product", mediaType: "video", order: 6 },
  { title: "Video Event", slug: "video-event", mediaType: "video", order: 7 },
  { title: "Video FnB", slug: "video-fnb", mediaType: "video", order: 8 },
  { title: "Video Wedding", slug: "video-wedding", mediaType: "video", order: 9 },
];

async function seed() {
  for (const cat of categories) {
    const _id = `category-${cat.slug}`;
    await client.createIfNotExists({
      _id,
      _type: "category",
      title: cat.title,
      slug: { _type: "slug", current: cat.slug },
      mediaType: cat.mediaType,
      order: cat.order,
    });
    console.log(`✓ ${cat.title}`);
  }
  console.log(`\nDone. ${categories.length} categories ready.`);
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
