import { SpacesPageView } from "@/components/page-views";
import type { SpacesPagePayload } from "@/lib/api";
import { fetchPage } from "@/lib/api";
import { getRequestLocale } from "@/lib/get-locale";
import { resolveHostname } from "@/lib/server-hostname";


export default async function SpacesPage() {
  const hostname = await resolveHostname();
  const locale = await getRequestLocale("fr");
  const page = await fetchPage<SpacesPagePayload>(hostname, "spaces", locale).catch(() => null);

  return <SpacesPageView locale={locale} page={page} />;
}
