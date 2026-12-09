import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, LOCALE_HEADER } from "@/i18n/config";
import { pathHasEnSuffix, stripLocale } from "@/i18n/path";

const PASSTHROUGH =
  /^\/(api|_next|admin|sitemap|llms\.txt|favicon|.*\.[a-z0-9]+$)/i;

export function middleware(request: NextRequest) {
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

  const response = (() => {
    if (!isEn) return NextResponse.next({ request: { headers: requestHeaders } });
    const url = request.nextUrl.clone();
    url.pathname = stripLocale(pathname);
    return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
  })();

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
