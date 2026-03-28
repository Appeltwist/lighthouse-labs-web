import { NextResponse, type NextRequest } from "next/server";

const SUPPORTED_LOCALES = ["en", "fr"];
const DEFAULT_LOCALE = "fr";


function extractLocale(pathname: string): string | null {
  const first = pathname.split("/")[1];
  return SUPPORTED_LOCALES.includes(first) ? first : null;
}


export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const explicitLocale = extractLocale(pathname);
  const locale = explicitLocale ?? DEFAULT_LOCALE;
  const stripped = explicitLocale ? pathname.replace(`/${locale}`, "") || "/" : pathname;

  const url = request.nextUrl.clone();
  url.pathname = stripped;

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", locale);
  requestHeaders.set("x-locale-explicit", explicitLocale ? "1" : "0");

  const response = NextResponse.rewrite(url, {
    request: {
      headers: requestHeaders,
    },
  });
  response.headers.set("x-locale", locale);
  response.headers.set("x-locale-explicit", explicitLocale ? "1" : "0");
  return response;
}


export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"],
};
