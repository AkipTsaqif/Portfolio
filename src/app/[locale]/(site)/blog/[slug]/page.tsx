import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { SanityBlogPost } from "@/components/sanity/sanity-blog-content";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, localizedPath, locales, type Locale } from "@/i18n/config";
import {
  getPostTranslation,
  getSanityPost,
  getSanitySlugs,
} from "@/lib/sanity/fetch";
import { postRedirectPath } from "@/lib/blog/post-redirect";
import { urlForImage } from "@/lib/sanity/image";
import { siteConfig } from "@/data/site";

export async function generateStaticParams() {
  const all = await Promise.all(
    locales.map(async (locale: Locale) => {
      const slugs = (await getSanitySlugs(locale)) ?? [];
      return slugs.map((slug) => ({ locale, slug }));
    }),
  );
  return all.flat();
}

export async function generateMetadata(
  { params }: PageProps<"/[locale]/blog/[slug]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug, locale } = await params;
  if (!isLocale(locale)) return {};
  const post = await getSanityPost(slug, locale);
  if (!post) return {};
  const socialImage = post.seo?.socialImage ?? post.coverImage;
  const defaultImages = (await parent).openGraph?.images ?? [];
  return {
    title: post.seo?.metaTitle ?? post.title,
    description: post.seo?.metaDescription ?? post.excerpt,
    alternates: {
      types: { "application/rss+xml": "/rss.xml" },
      ...(post.seo?.canonicalUrl ? { canonical: post.seo.canonicalUrl } : {}),
    },
    openGraph: {
      type: "article",
      locale: locale === "id" ? "id_ID" : "en_US",
      siteName: siteConfig.name,
      title: post.seo?.metaTitle ?? post.title,
      description: post.seo?.metaDescription ?? post.excerpt,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: socialImage
        ? [
            {
              url: urlForImage(socialImage)
                .width(1200)
                .height(630)
                .fit("crop")
                .auto("format")
                .url(),
              alt: socialImage.alt ?? "",
            },
          ]
        : defaultImages,
    },
  };
}

export default async function BlogPostPage({
  params,
}: PageProps<"/[locale]/blog/[slug]">) {
  const { slug, locale } = await params;
  if (!isLocale(locale)) notFound();
  const post = await getSanityPost(slug, locale);
  if (!post) {
    const translation = await getPostTranslation(slug, locale);
    const redirectPath = postRedirectPath(locale, slug, translation);
    if (redirectPath) redirect(redirectPath);
    notFound();
  }
  const dictionary = await getDictionary(locale);
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author?.name ?? siteConfig.name,
    },
    mainEntityOfPage: `${baseUrl}${localizedPath(locale, `/blog/${slug}`)}`,
  };
  return (
    <article className="shell article-wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Link className="back-link" href={localizedPath(locale, "/blog")}>
        ← {dictionary.common.backToJournal}
      </Link>
      <SanityBlogPost slug={slug} locale={locale} />
    </article>
  );
}
