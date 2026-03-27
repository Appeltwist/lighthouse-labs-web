import { HomePageView } from "@/components/home-page";
import { fetchHome } from "@/lib/api";
import { getRequestLocale } from "@/lib/get-locale";
import { resolveHostname } from "@/lib/server-hostname";


export default async function Page() {
  const hostname = await resolveHostname();
  const locale = await getRequestLocale("en");
  const home = await fetchHome(hostname, locale).catch(() => null);

  return <HomePageView home={home} locale={locale} />;
}
