export function RichHtml({
  html,
  className,
}: {
  html?: string | null;
  className?: string;
}) {
  if (!html) {
    return null;
  }

  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
