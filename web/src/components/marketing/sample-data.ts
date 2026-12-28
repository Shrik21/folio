import type { Portfolio } from "@/lib/types";

/**
 * Clearly fictional sample people used only for marketing demonstrations.
 * Every surface that renders these labels them as sample content. Links use
 * example.com (reserved for documentation) so nothing points at a real person.
 */

export type TemplateKind = "clean" | "developer" | "bento";

export type SamplePersona = {
  id: string;
  profession: string;
  name: string;
  slug: string;
  headline: string;
  summary: string;
  location: string;
  email: string;
  experience: { role: string; company: string; period: string; description: string }[];
  education: { degree: string; school: string; period: string }[];
  projects: { name: string; blurb: string; tags: string[]; url: string }[];
  skills: string[];
};

export const samplePersonas: SamplePersona[] = [
  {
    id: "developer",
    profession: "Developer",
    name: "Maya Chen",
    slug: "maya-chen",
    headline: "Backend engineer who makes slow systems fast.",
    summary: "Six years building APIs and data pipelines. I like boring infrastructure that never pages anyone.",
    location: "Toronto, CA",
    email: "maya@example.com",
    experience: [
      {
        role: "Senior Software Engineer",
        company: "Northwind Logistics",
        period: "2021 — Now",
        description: "Lead the routing platform team. Redesigned the job queue so delivery routes are ready before drivers start their shift.",
      },
      {
        role: "Software Engineer",
        company: "Parcel Labs",
        period: "2018 — 2021",
        description: "Built the carrier integration service that prints every shipping label.",
      },
    ],
    education: [{ degree: "BSc Computer Science", school: "Lakeshore Institute of Technology", period: "2014 — 2018" }],
    projects: [
      { name: "Routekit", blurb: "Open-source route optimiser used in last-mile delivery.", tags: ["Go", "PostGIS"], url: "https://example.com/routekit" },
      { name: "Queue Doctor", blurb: "CLI that diagnoses stuck background jobs.", tags: ["Rust", "Redis"], url: "https://example.com/queue-doctor" },
    ],
    skills: ["Go", "PostgreSQL", "Kubernetes", "gRPC", "Terraform"],
  },
  {
    id: "designer",
    profession: "Designer",
    name: "Leo Okafor",
    slug: "leo-okafor",
    headline: "Product designer turning complex tools into calm ones.",
    summary: "I design interfaces for people who use software eight hours a day, and I test everything with them.",
    location: "Lagos, NG",
    email: "leo@example.com",
    experience: [
      {
        role: "Lead Product Designer",
        company: "Fieldnote",
        period: "2022 — Now",
        description: "Own the editor experience end to end, from research sessions to the shipped design system.",
      },
      {
        role: "Product Designer",
        company: "Brightdesk",
        period: "2019 — 2022",
        description: "Designed the support inbox used by every customer team, and ran its weekly usability tests.",
      },
    ],
    education: [{ degree: "BA Visual Communication", school: "Harbour School of Design", period: "2015 — 2019" }],
    projects: [
      { name: "Fieldnote 2.0", blurb: "Redesigned the core editor; support tickets fell sharply.", tags: ["UX", "Systems"], url: "https://example.com/fieldnote" },
      { name: "Type Specimen", blurb: "A tiny tool for pairing variable fonts.", tags: ["Tooling", "Type"], url: "https://example.com/type-specimen" },
    ],
    skills: ["Figma", "Prototyping", "Research", "Design systems", "Motion"],
  },
  {
    id: "pm",
    profession: "Product Manager",
    name: "Priya Raman",
    slug: "priya-raman",
    headline: "Product manager for B2B platforms and pricing.",
    summary: "I connect customer problems to shipped outcomes, with clear roadmaps and fewer meetings.",
    location: "Bengaluru, IN",
    email: "priya@example.com",
    experience: [
      {
        role: "Senior Product Manager",
        company: "Ledgerly",
        period: "2020 — Now",
        description: "Run the billing and pricing roadmap for the platform team.",
      },
      {
        role: "Associate PM",
        company: "Cartwheel",
        period: "2017 — 2020",
        description: "Shipped the self-serve onboarding flow and the first admin dashboard.",
      },
    ],
    education: [{ degree: "MBA", school: "Western Coast Business School", period: "2015 — 2017" }],
    projects: [
      { name: "Usage-based billing", blurb: "Led the move from seats to metered pricing.", tags: ["Pricing", "B2B"], url: "https://example.com/billing" },
      { name: "Onboarding rethink", blurb: "Cut time-to-value from days to one session.", tags: ["Activation"], url: "https://example.com/onboarding" },
    ],
    skills: ["Roadmapping", "SQL", "Discovery", "Pricing", "Stakeholders"],
  },
];

export const sampleTemplates: {
  kind: TemplateKind;
  id: string;
  name: string;
  premium: boolean;
  blurb: string;
  /** Index into samplePersonas of the person who best shows off this template. */
  showcase: number;
}[] = [
  {
    kind: "clean",
    id: "clean-professional",
    name: "Clean Professional",
    premium: false,
    blurb: "Editorial and composed. Works for every profession.",
    showcase: 2,
  },
  {
    kind: "developer",
    id: "developer-command-center",
    name: "Developer Command Center",
    premium: true,
    blurb: "A dark canvas for systems, repos, and shipped work.",
    showcase: 0,
  },
  {
    kind: "bento",
    id: "bento-professional",
    name: "Bento Professional",
    premium: true,
    blurb: "Modular tiles for a varied, expressive body of work.",
    showcase: 1,
  },
];

export function findPersona(id?: string | null) {
  // allPersonas is declared further down; it is resolved at call time.
  return allPersonas.find((persona) => persona.id === id);
}

/** Shapes a sample person like a real saved portfolio, so the real renderer can display it. */
export function toSamplePortfolio(persona: SamplePersona, templateId: string): Pick<Portfolio, "templateId" | "profession" | "slug" | "content"> {
  return {
    templateId,
    profession: persona.profession,
    slug: persona.slug,
    content: {
      personalInfo: {
        name: persona.name,
        headline: persona.headline,
        email: persona.email,
        phone: "+1 415 555 0136",
        whatsapp: "",
        location: persona.location,
        summary: persona.summary,
        avatar: null,
      },
      experience: persona.experience.map((item, index) => ({ id: `${persona.id}-exp-${index}`, ...item })),
      education: persona.education.map((item, index) => ({ id: `${persona.id}-edu-${index}`, ...item })),
      skills: persona.skills,
      projects: persona.projects.map((project, index) => ({
        id: `${persona.id}-proj-${index}`,
        name: project.name,
        description: project.blurb,
        technologies: project.tags,
        githubUrl: "",
        liveUrl: project.url,
        image: null,
      })),
      socialLinks: { github: "", linkedin: "", twitter: "", website: "https://example.com" },
    },
  };
}

/* ---------------------------------------------------------------------------
 * More fictional sample people, so every template previews with someone who
 * fits its audience (a nurse in Care Team, a lawyer in Counsel, and so on).
 * ------------------------------------------------------------------------- */

const person = (p: Omit<SamplePersona, "projects"> & { projects: [string, string, string[]][] }): SamplePersona => ({
  ...p,
  projects: p.projects.map(([name, blurb, tags]) => ({ name, blurb, tags, url: `https://example.com/${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` })),
});

export const extraPersonas: SamplePersona[] = [
  person({
    id: "data", profession: "Data Scientist", name: "Arjun Mehta", slug: "arjun-mehta", location: "Pune, IN", email: "arjun@example.com",
    headline: "Data scientist who turns messy data into decisions.",
    summary: "I build forecasting models and the pipelines that keep them honest, and I explain the results to people who don't read notebooks.",
    experience: [
      { role: "Senior Data Scientist", company: "Monsoon Analytics", period: "2021 — Now", description: "Lead demand forecasting for a retail network and own model monitoring end to end." },
      { role: "Data Analyst", company: "Brightline Retail", period: "2018 — 2021", description: "Built the weekly sales dashboards that store managers actually use." },
    ],
    education: [{ degree: "MSc Statistics", school: "Deccan Institute of Science", period: "2016 — 2018" }],
    projects: [["Forecast Kit", "Open-source toolkit for hierarchical time-series forecasting.", ["Python", "PyTorch"]], ["Churn Radar", "Early-warning model for subscription cancellations.", ["SQL", "XGBoost"]]],
    skills: ["Python", "SQL", "Forecasting", "MLOps", "Statistics"],
  }),
  person({
    id: "frontend", profession: "Frontend Developer", name: "Nora Lindqvist", slug: "nora-lindqvist", location: "Stockholm, SE", email: "nora@example.com",
    headline: "Frontend engineer building fast, accessible interfaces.",
    summary: "I care about the details people feel: load time, keyboard support, and animation that explains rather than decorates.",
    experience: [
      { role: "Senior Frontend Engineer", company: "Fjord Commerce", period: "2022 — Now", description: "Lead the design system and the checkout rebuild across web and mobile." },
      { role: "Frontend Developer", company: "Nordlys Studio", period: "2019 — 2022", description: "Shipped React and React Native apps for retail and media clients." },
    ],
    education: [{ degree: "BSc Interaction Design", school: "Baltic University of Technology", period: "2016 — 2019" }],
    projects: [["Pocket Planner", "A calm budgeting app with offline sync.", ["React Native", "SQLite"]], ["Focus UI", "An accessible component library used by four product teams.", ["React", "TypeScript"]]],
    skills: ["React", "TypeScript", "Accessibility", "React Native", "Design systems"],
  }),
  person({
    id: "writer", profession: "Writer", name: "Hannah Kim", slug: "hannah-kim", location: "Seoul, KR", email: "hannah@example.com",
    headline: "Writer and editor telling stories about science and cities.",
    summary: "I report, write, and edit long-form features, and I help teams turn expert knowledge into prose people finish.",
    experience: [
      { role: "Features Editor", company: "The Harbour Review", period: "2021 — Now", description: "Commission and edit long-form features and run the monthly print edition." },
      { role: "Staff Writer", company: "City Signal", period: "2017 — 2021", description: "Covered urban planning and transit for a weekly readership." },
    ],
    education: [{ degree: "BA English Literature", school: "Hanbit University", period: "2013 — 2017" }],
    projects: [["The Quiet Commute", "A six-part series on how cities design for rest.", ["Series", "Reporting"]], ["Field Notes", "A weekly newsletter on the craft of science writing.", ["Newsletter", "Editing"]]],
    skills: ["Long-form writing", "Editing", "Interviewing", "Fact-checking", "Content strategy"],
  }),
  person({
    id: "marketer", profession: "Marketing Professional", name: "Chloe Martin", slug: "chloe-martin", location: "Lyon, FR", email: "chloe@example.com",
    headline: "Growth marketer who pairs creative work with clear measurement.",
    summary: "I plan campaigns, test them properly, and share what worked in plain language, so teams can repeat it.",
    experience: [
      { role: "Head of Growth", company: "Petal & Co.", period: "2022 — Now", description: "Run acquisition and lifecycle marketing for a direct-to-consumer brand." },
      { role: "Marketing Manager", company: "Rivière Travel", period: "2018 — 2022", description: "Relaunched the loyalty program and its email journeys." },
    ],
    education: [{ degree: "MSc Marketing", school: "École de Commerce de Lyon", period: "2016 — 2018" }],
    projects: [["Spring Relaunch", "A multichannel campaign that reintroduced the brand to lapsed customers.", ["Campaign", "Email"]], ["Test Library", "A shared log of every experiment and its result.", ["Experimentation", "Analytics"]]],
    skills: ["Lifecycle marketing", "Experimentation", "Paid social", "Copywriting", "Analytics"],
  }),
  person({
    id: "consultant", profession: "Consultant", name: "Omar Haddad", slug: "omar-haddad", location: "Dubai, AE", email: "omar@example.com",
    headline: "Strategy consultant for finance and operations teams.",
    summary: "I help leadership teams make hard operational calls with clear numbers and plans people can run with.",
    experience: [
      { role: "Principal", company: "Meridian Advisory", period: "2020 — Now", description: "Lead finance transformation programs for regional banks and insurers." },
      { role: "Senior Associate", company: "Crescent Partners", period: "2016 — 2020", description: "Built operating models and cost reviews for retail clients." },
    ],
    education: [{ degree: "MBA", school: "Gulf Business School", period: "2014 — 2016" }],
    projects: [["Close in Five", "Helped a bank shorten its month-end close from twelve days to five.", ["Finance", "Operations"]], ["Cost Clarity", "A spend review framework adopted by three business units.", ["Strategy", "Procurement"]]],
    skills: ["Strategy", "Financial modelling", "Operating models", "Stakeholder management", "Change management"],
  }),
  person({
    id: "teacher", profession: "Teacher", name: "Daniel Reyes", slug: "daniel-reyes", location: "Austin, US", email: "daniel@example.com",
    headline: "Science teacher who makes lab work the best part of the week.",
    summary: "I teach chemistry and physics to teenagers, mentor new teachers, and build hands-on units that stick.",
    experience: [
      { role: "Science Lead", company: "Riverside High School", period: "2020 — Now", description: "Lead a team of six teachers and redesigned the grade 10 lab program." },
      { role: "Chemistry Teacher", company: "Eastgate Academy", period: "2015 — 2020", description: "Taught chemistry to grades 9 to 12 and ran the after-school science club." },
    ],
    education: [{ degree: "MEd Science Education", school: "Hill Country University", period: "2013 — 2015" }],
    projects: [["Kitchen Chemistry", "A unit that teaches reactions with everyday ingredients.", ["Curriculum", "Labs"]], ["New Teacher Circle", "A monthly mentoring group for first-year teachers.", ["Mentoring"]]],
    skills: ["Curriculum design", "Lab safety", "Mentoring", "Assessment", "Classroom management"],
  }),
  person({
    id: "researcher", profession: "Researcher", name: "Mei Tanaka", slug: "mei-tanaka", location: "Kyoto, JP", email: "mei@example.com",
    headline: "Linguist researching how children learn a second language.",
    summary: "I lecture in applied linguistics and run long-term studies with schools; the work informs how language classes are taught.",
    experience: [
      { role: "Lecturer in Applied Linguistics", company: "Kamo University", period: "2019 — Now", description: "Teach undergraduate linguistics and lead a five-year classroom study." },
      { role: "Postdoctoral Researcher", company: "Institute for Language Learning", period: "2016 — 2019", description: "Ran fieldwork with twelve partner schools." },
    ],
    education: [{ degree: "PhD Linguistics", school: "Kamo University", period: "2012 — 2016" }],
    projects: [["Early Bilingual Study", "A five-year study of second-language learning in primary schools.", ["Research", "Fieldwork"]], ["Open Corpus", "An anonymised corpus of classroom conversations for other researchers.", ["Data", "Open science"]]],
    skills: ["Research design", "Statistics", "Fieldwork", "Teaching", "Academic writing"],
  }),
  person({
    id: "nurse", profession: "Nurse", name: "Amara Nwosu", slug: "amara-nwosu", location: "Manchester, UK", email: "amara@example.com",
    headline: "Nurse practitioner focused on calm, clear patient care.",
    summary: "I work across emergency and community care, and I train new nurses to communicate well under pressure.",
    experience: [
      { role: "Nurse Practitioner", company: "Northgate Community Health", period: "2021 — Now", description: "Run walk-in clinics and coordinate care for patients with long-term conditions." },
      { role: "Emergency Nurse", company: "St. Brigid's Hospital", period: "2016 — 2021", description: "Worked in a busy emergency department and trained new starters." },
    ],
    education: [{ degree: "MSc Advanced Practice", school: "University of the North", period: "2019 — 2021" }],
    projects: [["Clear Discharge", "Plain-language discharge notes written with patients.", ["Patient education"]], ["Triage Training", "A simulation course for newly qualified nurses.", ["Training", "Simulation"]]],
    skills: ["Triage", "Patient education", "Chronic care", "Clinical training", "Care coordination"],
  }),
  person({
    id: "policy", profession: "Policy Analyst", name: "Sofia Marin", slug: "sofia-marin", location: "Madrid, ES", email: "sofia@example.com",
    headline: "Policy analyst working on housing and community services.",
    summary: "I turn research and community input into policy options councils can act on, and I measure what changes.",
    experience: [
      { role: "Senior Policy Analyst", company: "Civic Futures Foundation", period: "2021 — Now", description: "Lead research on affordable housing and advise three city councils." },
      { role: "Community Organizer", company: "Barrio Unido", period: "2017 — 2021", description: "Organized tenant associations and ran public consultations." },
    ],
    education: [{ degree: "MA Public Policy", school: "Universidad del Centro", period: "2015 — 2017" }],
    projects: [["Homes Within Reach", "A housing policy review taken up by the city council.", ["Housing", "Research"]], ["Voices on the Block", "A neighbourhood consultation program run with tenant groups.", ["Community", "Engagement"]]],
    skills: ["Policy analysis", "Community engagement", "Research", "Public speaking", "Grant writing"],
  }),
  person({
    id: "lawyer", profession: "Lawyer", name: "James Whitford", slug: "james-whitford", location: "London, UK", email: "james@example.com",
    headline: "Commercial lawyer for technology and media companies.",
    summary: "I advise founders and in-house teams on contracts, licensing, and disputes, in language their board can follow.",
    experience: [
      { role: "Senior Associate", company: "Whitmore & Lane LLP", period: "2020 — Now", description: "Advise technology and media clients on licensing and commercial contracts." },
      { role: "Associate", company: "Harcourt Legal", period: "2016 — 2020", description: "Supported partners on disputes and regulatory matters." },
    ],
    education: [{ degree: "LLB Law", school: "King Alfred's College", period: "2011 — 2014" }],
    projects: [["Plain Terms", "Rewrote a software client's customer terms in plain English.", ["Contracts"]], ["Founder Clinic", "Free monthly legal clinics for early-stage founders.", ["Pro bono"]]],
    skills: ["Commercial contracts", "Licensing", "Disputes", "Regulatory", "Negotiation"],
  }),
  person({
    id: "security", profession: "DevOps Engineer", name: "Ines Duarte", slug: "ines-duarte", location: "Lisbon, PT", email: "ines@example.com",
    headline: "Platform and security engineer who keeps production boring.",
    summary: "I build the infrastructure teams deploy on, harden it, and write the runbooks that keep incidents short.",
    experience: [
      { role: "Staff Platform Engineer", company: "Tidewater Cloud", period: "2021 — Now", description: "Own the Kubernetes platform and the security review process." },
      { role: "Site Reliability Engineer", company: "Portobank", period: "2017 — 2021", description: "Led incident response and moved services to infrastructure as code." },
    ],
    education: [{ degree: "MSc Computer Networks", school: "Lisbon Technical Institute", period: "2015 — 2017" }],
    projects: [["Guardrails", "Policy checks that block risky infrastructure changes before they ship.", ["OPA", "Terraform"]], ["Runbook Hub", "Searchable incident runbooks linked from every alert.", ["Go", "Grafana"]]],
    skills: ["Kubernetes", "Terraform", "Incident response", "Threat modelling", "AWS"],
  }),
  person({
    id: "manager", profession: "Engineering Manager", name: "Kwame Mensah", slug: "kwame-mensah", location: "Accra, GH", email: "kwame@example.com",
    headline: "Engineering manager who grows teams that ship calmly.",
    summary: "I lead product engineering teams through growth: clear roadmaps, good hiring, and a pace people can sustain.",
    experience: [
      { role: "Engineering Manager", company: "Harvest Pay", period: "2021 — Now", description: "Lead three product teams building mobile payments for small businesses." },
      { role: "Senior Software Engineer", company: "Kente Labs", period: "2016 — 2021", description: "Tech-led the merchant platform and mentored six engineers." },
    ],
    education: [{ degree: "BSc Computer Engineering", school: "Coastal University", period: "2011 — 2015" }],
    projects: [["Payments Core", "Led the rebuild of the payments service behind every merchant transaction.", ["Architecture", "Leadership"]], ["Engineering Ladder", "A career framework for engineers, from junior to staff.", ["People", "Growth"]]],
    skills: ["Team leadership", "Hiring", "Roadmapping", "System design", "Mentoring"],
  }),
  person({
    id: "freelancer", profession: "Freelancer", name: "Lucia Romero", slug: "lucia-romero", location: "Valencia, ES", email: "lucia@example.com",
    headline: "Freelance brand and web designer for small businesses.",
    summary: "I help independent shops and studios look as good as their work, from logo to launch.",
    experience: [
      { role: "Freelance Designer", company: "Studio Romero", period: "2019 — Now", description: "Brand identities and websites for cafés, studios, and local makers." },
      { role: "Junior Designer", company: "Mar Agency", period: "2016 — 2019", description: "Designed campaigns and packaging for regional food brands." },
    ],
    education: [{ degree: "BA Graphic Design", school: "Escuela de Arte del Mar", period: "2012 — 2016" }],
    projects: [["Café Luna", "Identity and website for a neighbourhood café.", ["Branding", "Web"]], ["Maker Market", "Branding for a monthly craft market.", ["Identity", "Print"]]],
    skills: ["Brand identity", "Web design", "Illustration", "Packaging", "Client management"],
  }),
];

export const allPersonas: SamplePersona[] = [...samplePersonas, ...extraPersonas];

/** Which sample person best shows off each template. */
const showcaseByTemplate: Record<string, string> = {
  "clean-professional": "pm",
  "developer-command-center": "developer",
  "plain-text": "developer",
  "tech-lead": "manager",
  "frontend-studio": "frontend",
  "app-showcase": "frontend",
  "research-scientist": "data",
  neural: "data",
  "cloud-console": "security",
  "secure-shell": "security",
  "bento-professional": "designer",
  gallery: "designer",
  swiss: "freelancer",
  editorial: "writer",
  growth: "marketer",
  "bold-studio": "marketer",
  executive: "consultant",
  "freelance-studio": "freelancer",
  ledger: "consultant",
  educator: "teacher",
  "academic-cv": "researcher",
  "care-team": "nurse",
  impact: "policy",
  counsel: "lawyer",
  meridian: "writer",
  atelier: "designer",
  nocturne: "developer",
  vanguard: "consultant",
  lumen: "designer",
};

export function showcasePersona(templateId: string): SamplePersona {
  return allPersonas.find((persona) => persona.id === showcaseByTemplate[templateId]) ?? samplePersonas[2];
}
