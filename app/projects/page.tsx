import { ProjectsPageView } from "@/components/page-views";
import type { ProjectsPagePayload } from "@/lib/api";
import { fetchPage } from "@/lib/api";
import { getRequestLocale } from "@/lib/get-locale";
import { resolveHostname } from "@/lib/server-hostname";


export default async function ProjectsPage() {
  const hostname = await resolveHostname();
  const locale = await getRequestLocale("fr");
  const page = await fetchPage<ProjectsPagePayload>(hostname, "projects", locale).catch(() => null);

  return <ProjectsPageView locale={locale} page={page} />;
}
