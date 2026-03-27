import { headers } from "next/headers";


export async function resolveHostname() {
  const override = process.env.SITE_HOSTNAME_OVERRIDE?.trim();
  if (override) {
    return override;
  }

  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "lighthouse-labs.local:3000";
  return host.split(":")[0];
}
