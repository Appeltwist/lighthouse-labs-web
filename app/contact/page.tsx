import { ContactPageView } from "@/components/page-views";
import type { ContactPagePayload } from "@/lib/api";
import { fetchPage } from "@/lib/api";
import { getRequestLocale } from "@/lib/get-locale";
import { resolveHostname } from "@/lib/server-hostname";


export default async function ContactPage() {
  const hostname = await resolveHostname();
  const locale = await getRequestLocale("fr");
  const page = await fetchPage<ContactPagePayload>(hostname, "contact", locale).catch(() => null);

  return <ContactPageView locale={locale} page={page} />;
}
