import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

function detectLocale(request: NextRequest) {
  const accepted = request.headers.get("accept-language")?.toLowerCase() ?? "";
  if (accepted.split(",").some((language) => language.trim().startsWith("id")))
    return "id";
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return NextResponse.next();

  const locale = detectLocale(request);
  return NextResponse.redirect(
    new URL(`/${locale}${pathname === "/" ? "" : pathname}`, request.url),
  );
}

export const config = {
  matcher: [
    // Root-level files must not be locale-prefixed. `sw.js` is the important one: a service
    // worker's scope is set by its own path, so serving it from `/en/sw.js` would confine it to
    // `/en/` and it could not control the app. `manifest.webmanifest` is read by the browser
    // before any navigation, and a redirect there is not something it follows.
    // Image and static assets must never be locale-prefixed: next/image fetches the file in
    // `public/` directly, and a redirect to `/en/…` makes the optimiser reject it as invalid.
    "/((?!api|studio|_next/static|_next/image|sw.js|manifest.webmanifest|favicon.ico|sitemap.xml|robots.txt|rss.xml|pdf.worker.min.mjs|.*\\.webp$|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.avif$|.*\\.gif$|.*\\.svg$|.*\\.ico$).*)",
  ],
};
