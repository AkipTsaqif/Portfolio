import { sanityClient } from "./client";
import {
  destinationsQuery,
  postQuery,
  postsQuery,
  postSlugsQuery,
  postTranslationQuery,
} from "./queries";
import type { Locale } from "@/i18n/config";
import type {
  SanityDestination,
  SanityPost,
  SanityPostPreview,
  SanityPostTranslation,
} from "./types";

export async function getSanityPosts(
  locale: Locale,
): Promise<SanityPostPreview[] | null> {
  if (!sanityClient) return null;
  return sanityClient.fetch<SanityPostPreview[]>(
    postsQuery,
    { locale },
    { next: { revalidate: 3600, tags: ["posts"] } },
  );
}

export async function getSanityPost(
  slug: string,
  locale: Locale,
): Promise<SanityPost | null> {
  if (!sanityClient) return null;
  return sanityClient.fetch<SanityPost | null>(
    postQuery,
    { slug, locale },
    { next: { revalidate: 3600, tags: ["posts", `post:${slug}`] } },
  );
}

export async function getPostTranslation(
  slug: string,
  locale: Locale,
): Promise<SanityPostTranslation | null> {
  if (!sanityClient) return null;
  return sanityClient.fetch<SanityPostTranslation | null>(
    postTranslationQuery,
    { slug, locale },
    { next: { revalidate: 3600, tags: ["posts"] } },
  );
}

export async function getSanitySlugs(locale: Locale): Promise<string[] | null> {
  if (!sanityClient) return null;
  const rows = await sanityClient.fetch<{ slug: string }[]>(
    postSlugsQuery,
    { locale },
    { next: { revalidate: 3600, tags: ["posts"] } },
  );
  return rows?.map((row) => row.slug) ?? null;
}

export async function getSanityDestinations(): Promise<
  SanityDestination[] | null
> {
  if (!sanityClient) return null;
  return sanityClient.fetch<SanityDestination[]>(
    destinationsQuery,
    {},
    { next: { revalidate: 3600, tags: ["destinations"] } },
  );
}
