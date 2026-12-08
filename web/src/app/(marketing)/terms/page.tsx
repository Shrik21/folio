import { pageMetadata } from "@/lib/metadata";
import { LegalPage, type LegalSection } from "@/components/marketing/legal";

export const metadata = pageMetadata({
  title: "Terms",
  description: "Current Folio terms in plain language, including your responsibility for published content and the absence of billing.",
  path: "/terms",
});

const sections: LegalSection[] = [
  {
    title: "Your content",
    items: ["You are responsible for the accuracy of the work history you publish."],
  },
  {
    title: "What Folio does not do",
    items: ["Folio does not invent testimonials or visitor statistics."],
  },
  {
    title: "Plans and billing",
    items: [
      "The Studio plan is not sold in this release, and there is no checkout.",
      "Studio (premium) templates cannot be published until the Studio plan is available.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms"
      title="The terms, in plain language."
      lead="What you can expect from Folio today, and what Folio expects from you."
      updated="27 September 2026"
      sections={sections}
    />
  );
}
