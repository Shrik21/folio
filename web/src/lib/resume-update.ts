import type { PortfolioContent } from "./types";

export const resumeSections = [
  { key: "personalInfo", label: "Profile", description: "Name, headline, contact details, and summary" },
  { key: "experience", label: "Experience", description: "Replace the full list of roles and achievements" },
  { key: "education", label: "Education", description: "Replace the full list of education entries" },
  { key: "skills", label: "Skills", description: "Replace the full skills list" },
  { key: "projects", label: "Projects", description: "Replace the full project list and descriptions" },
  { key: "socialLinks", label: "Links", description: "Update links found in the new resume" },
] as const;
export type ResumeSection = typeof resumeSections[number]["key"];

export function hasResumeSection(content: PortfolioContent, key: ResumeSection) {
  if (key === "personalInfo") return Object.entries(content.personalInfo).some(([field, value]) => field !== "avatar" && typeof value === "string" && value.trim());
  if (key === "socialLinks") return Object.values(content.socialLinks).some(value => value.trim());
  return content[key].length > 0;
}

/** Empty extracted fields never erase existing profile/link values. Lists are
 * replaced only after explicit section selection; missing lists are not applied. */
export function mergeResumeUpdate(current: PortfolioContent, extracted: PortfolioContent, selected: ResumeSection[]): PortfolioContent {
  const next = structuredClone(current);
  for (const key of selected) {
    if (!hasResumeSection(extracted, key)) continue;
    if (key === "personalInfo") {
      for (const field of ["name", "headline", "email", "phone", "location", "summary"] as const) {
        if (extracted.personalInfo[field].trim()) next.personalInfo[field] = extracted.personalInfo[field].trim();
      }
      if (extracted.personalInfo.whatsapp?.trim()) next.personalInfo.whatsapp = extracted.personalInfo.whatsapp.trim();
    } else if (key === "socialLinks") {
      for (const field of ["github", "linkedin", "twitter", "website"] as const) {
        if (extracted.socialLinks[field].trim()) next.socialLinks[field] = extracted.socialLinks[field].trim();
      }
    } else if (key === "projects") {
      next.projects = extracted.projects.map(project => {
        const existing = current.projects.find(item => item.name.trim().toLowerCase() === project.name.trim().toLowerCase());
        return { ...structuredClone(project), image: existing?.image ?? project.image ?? null };
      });
    } else if (key === "skills") {
      next.skills = [...new Set(extracted.skills.map(skill => skill.trim()).filter(Boolean))];
    } else if (key === "education") next.education = structuredClone(extracted.education);
    else next.experience = structuredClone(extracted.experience);
  }
  return next;
}

export function sectionText(content: PortfolioContent, key: ResumeSection) {
  switch (key) {
    case "personalInfo": return [content.personalInfo.name, content.personalInfo.headline, content.personalInfo.email, content.personalInfo.phone, content.personalInfo.location, content.personalInfo.summary].filter(Boolean).join("\n");
    case "socialLinks": return Object.entries(content.socialLinks).filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join("\n");
    case "experience": return content.experience.map(item => [item.role, item.company, item.period, item.description].filter(Boolean).join("\n")).join("\n\n");
    case "education": return content.education.map(item => [item.degree, item.school, item.period].filter(Boolean).join("\n")).join("\n\n");
    case "projects": return content.projects.map(item => [item.name, item.description, item.technologies.join(", "), item.githubUrl, item.liveUrl].filter(Boolean).join("\n")).join("\n\n");
    case "skills": return content.skills.join(", ");
  }
}
