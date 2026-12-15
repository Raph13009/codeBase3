import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, LOCALE_HEADER } from "@/i18n/config";
import { pathHasEnSuffix } from "@/i18n/path";

const PASSTHROUGH =
  /^\/(api|_next|admin|taxhacker|sitemap|llms\.txt|favicon|.*\.[a-z0-9]+$)/i;

function isTaxhackerHost(host: string) {
  const name = host.split(":")[0].toLowerCase();
  return name === "taxhacker.boostaiconsulting.com" || name.startsWith("taxhacker.");
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = request.headers.get("host") || "";

  if (isTaxhackerHost(host)) {
    if (
      pathname.startsWith("/api/") ||
      pathname.startsWith("/_next") ||
      pathname.includes(".")
    ) {
      return NextResponse.next();
    }
    if (!pathname.startsWith("/taxhacker")) {
      const url = request.nextUrl.clone();
      url.pathname = `/taxhacker${pathname === "/" ? "" : pathname}`;
      return NextResponse.rewrite(url);
    }
    return NextResponse.next();
  }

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
