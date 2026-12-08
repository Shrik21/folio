const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type IntroInput = { name?: string; headline?: string; email?: string };
export type IntroErrors = Partial<Record<"name" | "headline" | "email", string>>;

export function validateIntro(input: IntroInput): IntroErrors {
  const errors: IntroErrors = {};
  const name = input.name?.trim() || "";
  const headline = input.headline?.trim() || "";
  const email = input.email?.trim() || "";
  if (!name) errors.name = "Enter your name so visitors know who you are.";
  else if (name.length > 120) errors.name = "Keep your name under 120 characters.";
  if (!headline) errors.headline = "Add a short headline that describes your work.";
  else if (headline.length > 200) errors.headline = "Keep your headline under 200 characters.";
  if (email && !emailPattern.test(email)) errors.email = "Enter a valid email, or leave this field blank.";
  return errors;
}

export function hasIntroErrors(errors: IntroErrors) {
  return Object.keys(errors).length > 0;
}

export function validateResumeFile(file: File) {
  if (!/\.(pdf|docx?)$/i.test(file.name)) return "Choose a PDF, DOC, or DOCX file.";
  if (file.size === 0) return "This file is empty. Choose another resume.";
  if (file.size > 10 * 1024 * 1024) return "This resume is larger than 10 MB.";
  return "";
}
