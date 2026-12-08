import { ArrowUpRight } from "lucide-react";
import {
  Footer,
  ProjectLinks,
  SectionNav,
  TagList,
  TemplateRoot,
  contactLinks,
  externalProps,
  headingTags,
  idMaker,
  projectTech,
  validEmail,
  type TemplateProps,
} from "./shared";

/** Bold creative layout on a dark stage: Neural, Bold Studio. */
export function CreativeTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const email = validEmail(view.email);
  const contacts = contactLinks(view);
  const words = (view.name || "Your name").trim().split(/\s+/);
  const lead = words.slice(0, -1).join(" ");
  const last = words[words.length - 1];
  const sectionTitle = "t-display text-3xl font-semibold tracking-tight @2xl:text-5xl";

  return (
    <TemplateRoot theme={theme} compact={compact} view={view} className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[720px] opacity-40 blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--t-accent), transparent), radial-gradient(closest-side at 70% 60%, var(--t-highlight), transparent)" }}
      />
      <div className="relative mx-auto max-w-6xl px-5 @2xl:px-10">
        <header className="flex flex-wrap items-center justify-between gap-4 py-6">
          <a href={`#${id("intro")}`} className="t-display text-lg font-semibold">
            {view.name || "Portfolio"}
          </a>
          <SectionNav view={view} hasContact={contacts.length > 0} id={id} className="t-muted flex flex-wrap gap-x-5 gap-y-1 text-sm" linkClassName="transition-colors hover:text-[var(--t-text)]" />
        </header>

        <section id={id("intro")} className="pt-12 pb-16 @3xl:pt-20">
          {view.profession ? (
            <p className="t-accent inline-flex items-center gap-2 text-sm font-semibold">
              <span aria-hidden className="h-2 w-2 rounded-full" style={{ background: "var(--t-accent)" }} />
              {view.profession}
            </p>
          ) : null}
          <Title className="t-display mt-5 text-[3.2rem] leading-[0.92] font-bold tracking-[-0.04em] text-balance @2xl:text-[6.5rem] @5xl:text-[8rem]">
            {lead ? `${lead} ` : null}
            <span className="t-gradient-text">{last}</span>
          </Title>
          {view.headline ? <p className="t-muted mt-6 max-w-2xl text-xl leading-relaxed @2xl:text-2xl">{view.headline}</p> : null}
          {view.skills.length > 0 ? (
            <>
              <p className="sr-only">Skills: {view.skills.join(", ")}</p>
              <p aria-hidden className="t-display mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-lg font-semibold @2xl:text-2xl">
                {view.skills.map((skill, index) => (
                  <span key={skill} className="inline-flex items-center gap-4">
                    {index > 0 ? <span className="t-accent">✦</span> : null}
                    {skill}
                  </span>
                ))}
              </p>
            </>
          ) : null}
        </section>

        {view.summary ? (
          <section aria-labelledby={id("about-title")} className="t-border grid gap-6 border-t py-14 @3xl:grid-cols-[220px_minmax(0,1fr)]">
            <Section id={id("about-title")} className="t-accent text-sm font-semibold">
              About
            </Section>
            <p className="text-xl leading-9 whitespace-pre-line @2xl:text-2xl @2xl:leading-10">{view.summary}</p>
          </section>
        ) : null}

        {view.projects.length > 0 ? (
          <section id={id("work")} aria-labelledby={id("work-title")} className="t-border border-t py-14">
            <Section id={id("work-title")} className={sectionTitle}>
              Selected work
            </Section>
            <ol className="mt-8">
              {view.projects.map((project, index) => (
                <li key={project.id || project.name} className="t-border group grid gap-3 border-t py-7 transition-colors hover:bg-[var(--t-surface)] @3xl:grid-cols-[80px_minmax(0,1.1fr)_minmax(0,1fr)] @3xl:gap-8 @3xl:px-4">
                  <span className="t-accent t-display text-2xl font-bold" aria-hidden>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <Item className="t-display text-2xl font-semibold tracking-tight @2xl:text-3xl">{project.name}</Item>
                    <TagList items={projectTech(project)} label="Tools used" className="mt-3" itemClassName="t-surface-alt rounded-full px-2.5 py-0.5 text-xs" />
                  </div>
                  <div>
                    {project.description ? <p className="t-muted text-[16px] leading-7 whitespace-pre-line">{project.description}</p> : null}
                    <ProjectLinks project={project} className="mt-3 text-sm font-semibold" linkClassName="t-link" />
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {view.experience.length > 0 || view.education.length > 0 ? (
          <section id={view.experience.length > 0 ? id("experience") : undefined} aria-labelledby={id("experience-title")} className="t-border border-t py-14">
            <Section id={id("experience-title")} className={sectionTitle}>
              {view.experience.length > 0 ? "Experience" : "Education"}
            </Section>
            <div className="mt-8 grid gap-4 @2xl:grid-cols-2">
              {view.experience.map((item) => (
                <article key={item.id || `${item.role}-${item.company}`} className="t-surface t-border t-radius border p-6">
                  {item.period ? <p className="t-accent text-sm font-semibold">{item.period}</p> : null}
                  <Item className="t-display mt-2 text-xl font-semibold">{item.role || item.company}</Item>
                  {item.role && item.company ? <p className="t-muted text-sm">{item.company}</p> : null}
                  {item.description ? <p className="t-muted mt-3 text-[15px] leading-7 whitespace-pre-line">{item.description}</p> : null}
                </article>
              ))}
              {view.education.map((item) => (
                <article key={item.id || `${item.degree}-${item.school}`} className="t-surface-alt t-radius p-6">
                  {item.period ? <p className="t-accent text-sm font-semibold">{item.period}</p> : null}
                  <Item className="t-display mt-2 text-xl font-semibold">{item.degree || item.school}</Item>
                  {item.degree && item.school ? <p className="t-muted text-sm">{item.school}</p> : null}
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {contacts.length > 0 ? (
          <section id={id("contact")} aria-labelledby={id("contact-title")} className="t-border border-t py-16 @3xl:py-24">
            <Section id={id("contact-title")} className="t-display text-[3rem] leading-none font-bold tracking-[-0.04em] @2xl:text-[6rem]">
              Let&apos;s <span className="t-gradient-text">talk.</span>
            </Section>
            {email ? (
              <a href={`mailto:${email}`} className="t-display mt-8 inline-flex max-w-full items-center gap-3 text-xl font-semibold underline decoration-[var(--t-accent)] decoration-2 underline-offset-8 @2xl:text-3xl">
                <span className="truncate">{email}</span>
                <ArrowUpRight className="h-6 w-6 shrink-0" aria-hidden />
              </a>
            ) : null}
            <ul className="t-muted mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {contacts
                .filter((contact) => contact.key !== "email")
                .map((contact) => (
                  <li key={contact.key}>
                    <a href={contact.href} {...externalProps(contact.external)} className="transition-colors hover:text-[var(--t-text)]">
                      {contact.label} ↗
                    </a>
                  </li>
                ))}
            </ul>
          </section>
        ) : null}

        <Footer view={view} className="t-border border-t py-6" />
      </div>
    </TemplateRoot>
  );
}
