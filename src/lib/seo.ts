// Pomoćne funkcije za JSON-LD (strukturirani podaci za Google).

export function breadcrumbLd(site: URL | undefined, items: { href: string; label: string }[]) {
  const abs = (href: string) => (site ? new URL(href, site).href : href);
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ href: '/', label: 'Početna' }, ...items].map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.label,
      item: abs(it.href),
    })),
  };
}

export function faqLd(faq: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
