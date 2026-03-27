import { NarrativePageView } from "@/components/narrative-page";
import { fetchNarrativePage } from "@/lib/api";
import { getRequestLocale } from "@/lib/get-locale";
import { resolveHostname } from "@/lib/server-hostname";


export default async function ContactPage() {
  const hostname = await resolveHostname();
  const locale = await getRequestLocale("en");
  const page = await fetchNarrativePage(hostname, "contact", locale).catch(() => null);

  return <NarrativePageView fallbackTitle="Contact" locale={locale} page={page} />;
}
