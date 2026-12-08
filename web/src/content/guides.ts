export const guides = [
  {
    slug: "resume-to-portfolio",
    title: "How to turn a resume into a portfolio",
    description: "Use your existing resume as a source, then rewrite it for a public page.",
    datePublished: "2026-09-01",
    dateModified: "2026-09-26",
    body: [
      "Start with the resume you already send. Upload it as a PDF or DOCX, up to 10 MB, and Folio's AI pulls out your name, headline, contact details, summary, experience, education, projects, and skills. It only uses facts written in your file, and it flags any field it could not verify.",
      "Treat that first draft as a starting point, not a finished page. Read every field, fix anything that was flagged, and rewrite lines that sound like a resume rather than a person. If the AI is unavailable, a simpler parser fills in only the basics, such as your name, email, and links, so expect to type a little more.",
      "A portfolio is not a PDF in a browser. Keep one headline, a short summary, a few projects with links, and contact details you are willing to publish.",
      "Publish only when the name, headline, and at least one piece of work feel true. You can unpublish without deleting the draft.",
    ],
  },
  {
    slug: "developers",
    title: "Portfolio guidance for developers",
    description: "Show shipped systems without dumping every repository onto the page.",
    datePublished: "2026-09-01",
    dateModified: "2026-09-27",
    body: [
      "Lead with two or three projects that a hiring manager can open. Include the problem, your role, and a live or GitHub URL. Skip vanity star counts you cannot verify.",
      "Plain Text, Frontend Studio, Research Scientist, and Cloud Console are technical templates you can publish for free today. Developer Command Center and the other Studio designs can be previewed with your own content, but they can't be published until Studio is available.",
      "Keep skills honest. A short list of tools you used in the projects above is more useful than a wall of logos.",
    ],
  },
  {
    slug: "designers",
    title: "Portfolio guidance for designers",
    description: "Give each project context, not only a gallery of images.",
    datePublished: "2026-09-01",
    dateModified: "2026-09-27",
    body: [
      "Write what you were asked to do, the constraint, and the outcome. Folio's project cards are text-first today, so link each project to a live page or a case study where people can see the visuals.",
      "Gallery and Swiss are free design templates you can publish today. Bento Professional is a Studio design: you can preview it with your content, but it can't be published in this version.",
      "Gallery gives every project a bold generated cover, and Swiss leans on strict typography. Both read well without images, which suits design work that lives behind a link.",
    ],
  },
  {
    slug: "freelancers",
    title: "Portfolio guidance for freelancers",
    description: "Make it easy to hire you without oversharing private client data.",
    datePublished: "2026-09-01",
    dateModified: "2026-09-14",
    body: [
      "State who you help and how to start a conversation. A public email is enough; phone numbers are optional.",
      "Name outcomes you can stand behind. Folio will not invent testimonials or revenue figures.",
      "Use the same public link on proposals and invoices. Editing later does not change the slug.",
    ],
  },
] as const;

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}

const guideDateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** "2026-09-26" -> "26 September 2026" (UTC, so the day never shifts by timezone). */
export function formatGuideDate(isoDate: string) {
  return guideDateFormat.format(new Date(`${isoDate}T00:00:00Z`));
}

/** Rough reading time at ~200 words per minute, never less than one minute. */
export function readingMinutes(body: readonly string[]) {
  const words = body.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
