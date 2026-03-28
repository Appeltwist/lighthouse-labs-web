import { notFound } from "next/navigation";

import { ProjectDetailView } from "@/components/page-views";
import { ApiError, fetchProjectDetail } from "@/lib/api";
import { getRequestLocale } from "@/lib/get-locale";
import { resolveHostname } from "@/lib/server-hostname";


export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hostname = await resolveHostname();
  const locale = await getRequestLocale("fr");
  const project = await fetchProjectDetail(hostname, slug, locale).catch((error) => {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    return null;
  });

  return <ProjectDetailView locale={locale} project={project} />;
}
