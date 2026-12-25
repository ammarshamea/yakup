import { copy, site } from "@/content/ar";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.legalName,
    alternateName: [site.name, site.brand],
    url: site.url,
    image: `${site.url}/og.jpg`,
    telephone: [`+963${site.phones.primary.slice(1)}`, `+963${site.phones.secondary.slice(1)}`],
    address: {
      "@type": "PostalAddress",
      streetAddress: "طريق المطار - اول طريق المليحة",
      addressLocality: site.city,
      addressCountry: "SY",
    },
    hasMap: site.maps,
    areaServed: site.city,
    sameAs: [site.instagram, site.facebook],
    description: copy.heroLead,
    inLanguage: "ar",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/#faq`,
    inLanguage: "ar",
    mainEntity: copy.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
