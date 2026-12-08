import { pageMetadata } from "@/lib/metadata";
import { LegalPage, type LegalSection } from "@/components/marketing/legal";

export const metadata = pageMetadata({
  title: "Privacy",
  description:
    "What Folio stores and why: your sign-in name and email, the portfolio you save, and page views. Resume files are not saved; their text is sent to Google's Gemini API when AI import is on.",
  path: "/privacy",
});

const sections: LegalSection[] = [
  {
    title: "What Folio stores",
    items: [
      "The name and verified email address that Google or GitHub shares when you sign in.",
      "The portfolio content you save: your details, experience, education, projects, skills, and links.",
      "A count of page views for each published portfolio.",
    ],
  },
  {
    title: "Your resume file",
    items: [
      "Uploaded files are processed in memory and are not saved.",
      "When AI import is turned on, the text of your resume is sent to Google's Gemini API to extract your details. If AI is unavailable, a simpler parser runs on Folio's own server instead.",
      "Nothing extracted is published until you review it and press Publish.",
    ],
  },
  {
    title: "What is public",
    items: [
      "Drafts and unpublished portfolios are private. Visitors see a not-found page.",
      "Published portfolios can be seen by anyone with the link, and they are listed in Folio's sitemap so search engines can find them.",
      "You can unpublish at any time to take your page down.",
    ],
  },
  {
    title: "Cookies and browser storage",
    items: [
      "Your session uses an HttpOnly cookie.",
      "Your theme choice is saved in your browser's local storage, and setup progress is kept in its session storage until you publish.",
      "There is no advertising pixel.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="What Folio stores, and why."
      lead="A plain-language summary of the data Folio handles today."
      updated="26 September 2026"
      sections={sections}
    />
  );
}
