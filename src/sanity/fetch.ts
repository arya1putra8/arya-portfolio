import type { QueryParams } from "next-sanity";

import { client } from "./client";

export async function sanityFetch<T = unknown>(
  query: string,
  params: QueryParams = {},
  tags: string[] = [],
): Promise<T> {
  return client.fetch<T>(query, params, {
    next: {
      revalidate: 60,
      tags,
    },
  });
}
