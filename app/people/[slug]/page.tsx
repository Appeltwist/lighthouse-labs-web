import { notFound } from "next/navigation";

import { PersonDetailView } from "@/components/page-views";
import { ApiError, fetchPersonDetail } from "@/lib/api";
import { getRequestLocale } from "@/lib/get-locale";
import { resolveHostname } from "@/lib/server-hostname";


export default async function PersonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hostname = await resolveHostname();
  const locale = await getRequestLocale("fr");
  const person = await fetchPersonDetail(hostname, slug, locale).catch((error) => {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    return null;
  });

  return <PersonDetailView locale={locale} person={person} />;
}
