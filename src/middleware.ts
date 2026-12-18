import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, LOCALE_HEADER } from "@/i18n/config";
import { pathHasEnSuffix } from "@/i18n/path";

const PASSTHROUGH =
  /^\/(api|_next|admin|sitemap|llms\.txt|favicon|.*\.[a-z0-9]+$)/i;

const LEGACY_HOSTS = new Set([
  "boostaiconsulting.com",
  "www.boostaiconsulting.com",
  "www.siveva.com",
]);

export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase() ?? "";
  if (LEGACY_HOSTS.has(host)) {
    const url = request.nextUrl.clone();
    url.protocol = "https";
    url.host = "siveva.com";
    return NextResponse.redirect(url, 301);
  }

  const { pathname } = request.nextUrl;

  // Legacy agentic-commerce URLs → suffix model
  if (pathname === "/en/agentic-commerce" || pathname === "/en/agentic-commerce/") {
    const url = request.nextUrl.clone();
    url.pathname = "/agentic-commerce/en";
    return NextResponse.redirect(url, 308);
  }
  if (pathname === "/fr/agentic-commerce" || pathname === "/fr/agentic-commerce/") {
    const url = request.nextUrl.clone();
    url.pathname = "/agentic-commerce";
    return NextResponse.redirect(url, 308);
  }

  if (PASSTHROUGH.test(pathname) || pathname.includes(".")) {
    return NextResponse.next();
  }

  const isEn = pathHasEnSuffix(pathname);
  const locale = isEn ? "en" : "fr";
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(LOCALE_HEADER, locale);

  // Do not rewrite /page/en back to /page. A rewrite makes Next.js treat both
  // languages as the same route, so a client-side switch updates the address
  // bar and then snaps it back, and the page stays in the previous language
  // until a full reload. /page/en is a real route (see the en/page.tsx files).
  const response = NextResponse.next({ request: { headers: requestHeaders } });

  response.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  response.headers.set(LOCALE_HEADER, locale);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
