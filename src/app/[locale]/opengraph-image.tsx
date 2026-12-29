import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";
import { defaultLocale, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export const alt = "Akip Tsaqif — Full-stack developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = isLocale(locale) ? locale : defaultLocale;
  const dictionary = await getDictionary(resolvedLocale);
  const { heroTitle, heroAccent } = dictionary.home;

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#f4f1ea",
        color: "#1f2925",
        padding: "60px 60px 88px 60px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            marginRight: 24,
            backgroundColor: "#1f2925",
            color: "#f4f1ea",
            fontSize: 38,
            fontWeight: 700,
          }}
        >
          AT
        </div>
        <div style={{ display: "flex", fontSize: 36, fontWeight: 600 }}>
          {siteConfig.name}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          fontSize: 64,
          fontWeight: 700,
          lineHeight: 1.15,
        }}
      >
        <div style={{ display: "flex" }}>{heroTitle}</div>
        <div style={{ display: "flex" }}>{heroAccent}</div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 30,
          color: "#5f6761",
        }}
      >
        <div style={{ display: "flex" }}>{siteConfig.role}</div>
        <div style={{ display: "flex" }}>Next.js · React · Go · .NET</div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 24,
          backgroundColor: "#d9ef57",
          display: "flex",
        }}
      />
    </div>,
    { ...size },
  );
}
