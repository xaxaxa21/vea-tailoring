import { type NextRequest, NextResponse } from "next/server";

/*
 * Language routing. Romanian is the default and has no prefix (/ateliere/titan
 * is served from app/[lang] with lang = "ro" by an internal rewrite). English
 * lives under /en. /ro/... redirects to the unprefixed URL so every page has
 * exactly one public URL per language (clean hreflang + canonical).
 * Self-contained on purpose: Proxy should not import app modules.
 */
const PREFIXED = ["en"];
const DEFAULT = "ro";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  /* Skip internals, API routes and files (sitemap.xml, images, fonts). */
  if (pathname.startsWith("/_next") || pathname.startsWith("/api") || /\.[a-z0-9]+$/i.test(pathname)) {
    return NextResponse.next();
  }
  const first = pathname.split("/")[1] ?? "";

  if (PREFIXED.includes(first)) return NextResponse.next();

  if (first === DEFAULT) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(DEFAULT.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

/*
 * Broad matcher, filtered in code above: the negative-lookahead matcher form
 * only matched "/" in this Next version's dev server.
 */
export const config = {
  matcher: ["/:path*"],
};
