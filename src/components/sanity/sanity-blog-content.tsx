import { getSanityPost, getSanityPosts } from "@/lib/sanity/fetch";
import { SanityPostArticle } from "./sanity-post";
import { SanityPostCard } from "./sanity-post-card";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { SanityPostPreview } from "@/lib/sanity/types";

export function SanityLatestPosts({
  posts,
  locale,
}: {
  posts: SanityPostPreview[];
  locale: Locale;
}) {
  return (
    <>
      {posts.slice(0, 3).map((post) => (
        <SanityPostCard key={post._id} locale={locale} post={post} />
      ))}
    </>
  );
}

export async function SanityBlogIndex({ locale }: { locale: Locale }) {
  const dictionary = await getDictionary(locale);
  const posts = (await getSanityPosts(locale)) ?? [];
  if (posts.length === 0)
    return <p className="empty-content">{dictionary.blog.empty}</p>;
  return (
    <div className="post-grid blog-page-grid">
      {posts.map((post) => (
        <SanityPostCard key={post._id} locale={locale} post={post} />
      ))}
    </div>
  );
}

export async function SanityBlogPost({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const post = await getSanityPost(slug, locale);
  if (!post) return null;
  return <SanityPostArticle post={post} locale={locale} />;
}
