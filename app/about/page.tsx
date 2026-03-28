import { AboutPageView } from "@/components/page-views";
import type { AboutPagePayload } from "@/lib/api";
import { fetchPage } from "@/lib/api";
import { getRequestLocale } from "@/lib/get-locale";
import { resolveHostname } from "@/lib/server-hostname";


export default async function AboutPage() {
  const hostname = await resolveHostname();
  const locale = await getRequestLocale("fr");
  const page = await fetchPage<AboutPagePayload>(hostname, "about", locale).catch(() => null);

  return <AboutPageView locale={locale} page={page} />;
}
