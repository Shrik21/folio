import type { PortfolioContent } from "./types";

/** Fictional sample, in the same shape as the live template previews. */
export const sampleContent: PortfolioContent = {
  personalInfo: {
    name: "Ananya Iyer",
    headline: "I design the quiet parts of complex products.",
    email: "ananya@example.com",
    phone: "+91 98450 11220",
    location: "Bengaluru, India",
    summary:
      "I work on the moments people have to trust: a bill they can explain, an empty state that tells the truth, a sentence that says what happens next. At Northwind I lead a small team on the tools finance and operations actually finish.",
    avatar: null,
  },
  experience: [
    {
      id: "exp-northwind",
      role: "Staff Product Designer",
      company: "Northwind",
      period: "2022 — Present",
      description:
        "Lead design for billing, permissions, and the admin home. Started a weekly critique and a component library the product teams now extend on their own.",
    },
    {
      id: "exp-fieldnote",
      role: "Product Designer",
      company: "Fieldnote",
      period: "2018 — 2022",
      description:
        "Designed the editor and the publishing flow for a writing tool used by independent researchers and small newsrooms.",
    },
    {
      id: "exp-kaveri",
      role: "Interaction Designer",
      company: "Studio Kaveri",
      period: "2015 — 2018",
      description:
        "Client work for cultural institutions: exhibition graphics, wayfinding, and a collections site meant to be read on a phone in the gallery.",
    },
  ],
  education: [
    {
      id: "edu-nid",
      school: "National Institute of Design, Ahmedabad",
      degree: "M.Des, Graphic Design",
      period: "2013 — 2015",
    },
    {
      id: "edu-srishti",
      school: "Srishti Institute of Art, Design and Technology",
      degree: "B.Des",
      period: "2009 — 2013",
    },
  ],
  skills: [
    "Product design",
    "Design systems",
    "Prototyping",
    "Information architecture",
    "Workshop facilitation",
    "Research interviews",
    "Writing",
    "Accessibility",
    "Service design",
    "Figma",
  ],
  projects: [
    {
      id: "proj-billing",
      name: "Northwind Billing",
      description: "Replaced a seat-based checkout with a usage page finance could explain to a customer without booking a call.",
      technologies: ["Product", "Systems", "Writing"],
      githubUrl: "",
      liveUrl: "https://example.com/northwind-billing",
      image: null,
    },
    {
      id: "proj-editor",
      name: "Fieldnote Editor",
      description: "A writing surface with citations that stay out of the way until the sentence needs a source.",
      technologies: ["Interaction", "Editorial"],
      githubUrl: "",
      liveUrl: "https://example.com/fieldnote",
      image: null,
    },
    {
      id: "proj-collections",
      name: "Kaveri Collections",
      description: "A public catalogue for a small museum, set in type large enough to read while standing in front of the work.",
      technologies: ["Information architecture", "Content"],
      githubUrl: "",
      liveUrl: "https://example.com/kaveri",
      image: null,
    },
    {
      id: "proj-critique",
      name: "Critique Kit",
      description: "A one-page guide and a short list of questions the team reads before a design review, so the work gets the first word.",
      technologies: ["Facilitation", "Writing"],
      githubUrl: "https://github.com/example/critique-kit",
      liveUrl: "",
      image: null,
    },
  ],
  socialLinks: {
    github: "https://github.com/example/ananya",
    linkedin: "https://www.linkedin.com/in/example",
    twitter: "https://x.com/example",
    website: "https://example.com",
  },
};
