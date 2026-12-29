import { localizedPath, type Locale } from "@/i18n/config";
import type { SanityPostTranslation } from "@/lib/sanity/types";

/**
 * Target path for a blog post slug requested under a locale that has no post
 * with that slug.
 *
 * Returns null when no post in another language has the slug, so the caller can
 * show a 404. A published translation with another slug redirects to that URL;
 * an unpublished translation, or one that resolves to the same URL, falls back
 * to the locale's journal index.
 */
export function postRedirectPath(
  locale: Locale,
  slug: string,
  translation: SanityPostTranslation | null,
): string | null {
  if (!translation) return null;
  const translatedSlug = translation.translatedSlug;
  if (!translatedSlug || translatedSlug === slug) {
    return localizedPath(locale, "/blog");
  }
  return localizedPath(locale, `/blog/${translatedSlug}`);
}
