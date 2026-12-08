/** Turns the parser's technical warnings into plain language for the details step. */
export function friendlyWarning(warning: string) {
  const match = /^Unverified field: (\w+)\.(\w+)$/.exec(warning.trim());
  if (!match) return warning;
  const [, section, key] = match;
  if (section === "personalInfo") {
    const labels: Record<string, string> = { name: "name", email: "email", phone: "phone number", location: "location" };
    return `Double-check your ${labels[key] ?? key}. We couldn't find it word for word in your file.`;
  }
  const index = Number(key);
  const labels: Record<string, string> = { experience: "role", projects: "project", education: "education entry" };
  if (labels[section] && Number.isFinite(index)) {
    return `Double-check ${labels[section]} ${index + 1} in the preview. We couldn't match it exactly to your file.`;
  }
  return warning;
}
