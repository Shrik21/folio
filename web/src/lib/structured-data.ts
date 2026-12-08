import type { Portfolio } from "./types";
import { originUrl } from "./utils";

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Folio",
    url: originUrl(),
    description: "Turn a resume into a shareable portfolio.",
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Folio",
    url: originUrl(),
    description: "A portfolio builder with free templates for technical and non-technical careers, and planned Studio features.",
  };
}

export function softwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Folio",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    // Only list offers people can actually get. Studio has no checkout, so it
    // must not be advertised to search engines as purchasable or pre-orderable.
    offers: [
      {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        name: "Free",
        availability: "https://schema.org/InStock",
      },
    ],
  };
}

export function faqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleSchema(input: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    url: input.url,
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    author: { "@type": "Organization", name: "Folio" },
  };
}

function httpUrl(value?: string | null) {
  if (!value?.trim()) return undefined;
  try {
    const input = value.trim();
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(input) ? input : `https://${input}`);
    return ["http:", "https:"].includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export function personSchema(portfolio: Portfolio, pageUrl: string) {
  const info = portfolio.content.personalInfo;
  const sameAs = Object.values(portfolio.content.socialLinks)
    .map((value) => httpUrl(value))
    .filter((value): value is string => Boolean(value));
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: info.name || "Portfolio",
    jobTitle: info.headline || portfolio.profession,
    description: info.summary || undefined,
    email: info.email || undefined,
    url: pageUrl,
    sameAs: sameAs.length ? sameAs : undefined,
  };
}

export function profilePageSchema(portfolio: Portfolio, pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: pageUrl,
    mainEntity: personSchema(portfolio, pageUrl),
  };
}
