/** FAQPage structured data for a visible FAQ list, so search and answer engines can read each answer. */
export function FaqSchema({ items }: { items: ReadonlyArray<{ q: string; a: string }> }) {
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
