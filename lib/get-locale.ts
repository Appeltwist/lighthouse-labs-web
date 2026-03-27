import { headers } from "next/headers";


export async function getRequestLocale(defaultLocale = "en") {
  const requestHeaders = await headers();
  const isExplicit = requestHeaders.get("x-locale-explicit") === "1";
  if (isExplicit) {
    return requestHeaders.get("x-locale") ?? defaultLocale;
  }
  return defaultLocale;
}
