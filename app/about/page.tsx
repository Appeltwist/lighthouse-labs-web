import { NarrativePageView } from "@/components/narrative-page";
import { fetchNarrativePage } from "@/lib/api";
import { getRequestLocale } from "@/lib/get-locale";
import { resolveHostname } from "@/lib/server-hostname";


export default async function AboutPage() {
  const hostname = await resolveHostname();
  const locale = await getRequestLocale("en");
  const page = await fetchNarrativePage(hostname, "about", locale).catch(() => null);

  return <NarrativePageView fallbackTitle="About Lighthouse Labs" locale={locale} page={page} />;
}
