// Local-only test API. Never use this server in production.
import { createServer } from "node:http";
const content = {
  personalInfo: { name: "Alex Example", headline: "Software Engineer", email: "alex@example.com", phone: "", location: "", summary: "A manually written introduction to keep.", avatar: null },
  experience: [{ id: "old-role", role: "Engineer", company: "Example Labs", period: "2020 - 2022", description: "Original role description." }],
  education: [], skills: ["JavaScript"], projects: [],
  socialLinks: { github: "", linkedin: "", twitter: "", website: "https://example.com" },
};
let portfolio = { id: "101", slug: "alex-example", profession: "developer", purpose: "job", templateId: "clean-professional", status: "published", content, views: 17, updatedAt: "2026-10-07T10:00:00.000Z", publishedAt: "2026-10-01T10:00:00.000Z" };
const extracted = structuredClone(content);
extracted.personalInfo.summary = "New resume summary.";
extracted.experience = [{ id: "new-role", role: "Senior Engineer", company: "New Example Labs", period: "2022 - Present", description: "Led the platform upgrade." }];
extracted.skills = ["TypeScript", "React", "Docker"];
let writes = 0, parses = 0, failSave = false;
const server = createServer(async (req, res) => {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString();
  res.setHeader("Content-Type", "application/json");
  const send = (body, status = 200) => { res.statusCode = status; res.end(JSON.stringify(body)); };
  if (req.url === "/api/templates") return send([{
    id: "qa-custom-template", name: "QA Custom Template", category: "Software Engineering",
    description: "Fictional template for checking uploaded design rendering.",
    premium: false, accent: "#c2410c", layout: "minimal", recommendedFor: ["Developer"],
    groups: ["technical"], source: "custom", hidden: false,
    theme: { base: "light", bg: "#fff7ed", accent: "#c2410c", headingFont: "mono", radius: 0 },
  }]);
  if (req.url === "/api/auth/session") return send({ authenticated: true, user: { id: "test-only", name: "Alex Example", email: "alex@example.com", provider: "google", avatarUrl: null } });
  if (req.url === "/api/portfolios" && req.method === "GET") return send(portfolio);
  if (req.url === "/api/resume/parse" && req.method === "POST") {
    if (!req.headers["content-type"]?.includes("multipart/form-data; boundary=") || !raw.includes('name="file"')) return send({ error: "Expected a multipart file." }, 400);
    parses++;
    return send({ fileName: "fictional-resume.pdf", extracted, warnings: ["Review extracted facts before applying changes."] });
  }
  if (req.url === "/api/portfolios/101" && req.method === "PATCH") {
    if (failSave) return send({ message: "Test save failure. Please retry." }, 503);
    const body = JSON.parse(raw);
    portfolio = { ...portfolio, content: body.content, updatedAt: new Date().toISOString() };
    writes++;
    return send(portfolio);
  }
  if (req.url === "/test/state") return send({ writes, parses, portfolio });
  if (req.url === "/test/control" && req.method === "POST") {
    const command = JSON.parse(raw);
    failSave = Boolean(command.failSave);
    if (command.stale) portfolio = { ...portfolio, updatedAt: new Date().toISOString() };
    if (command.draft) portfolio = { ...portfolio, status: "draft" };
    return send({ ok: true });
  }
  return send({ message: "Test route not found." }, 404);
});
server.listen(4040, "127.0.0.1", () => console.log("Fictional test API: http://127.0.0.1:4040"));
