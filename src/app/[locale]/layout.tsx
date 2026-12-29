import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/data/site";
import { defaultLocale, isLocale, locales } from "@/i18n/config";
import { I18nProvider } from "@/i18n/client-context";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = isLocale(locale) ? locale : defaultLocale;
  const dictionary = await getDictionary(resolvedLocale);
  const description =
    resolvedLocale === "id"
      ? dictionary.home.metaDescription
      : siteConfig.description;

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    ),
    title: {
      default: `${siteConfig.name} — ${siteConfig.role}`,
      template: `%s — ${siteConfig.name}`,
    },
    description,
    openGraph: {
      type: "website",
      locale: resolvedLocale === "id" ? "id_ID" : "en_US",
      siteName: siteConfig.name,
    },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = await getDictionary(locale);

  return (
    <I18nProvider locale={locale} dictionary={dictionary}>
      <div lang={locale} data-locale={locale}>
        <a className="skip-link" href="#main-content">
          {dictionary.common.skipToContent}
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </div>
    </I18nProvider>
  );
}
