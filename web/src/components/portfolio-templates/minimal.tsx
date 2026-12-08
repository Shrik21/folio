import type { ReactNode } from "react";
import {
  Footer,
  ProjectLinks,
  SectionNav,
  TemplateRoot,
  contactLinks,
  externalProps,
  headingTags,
  idMaker,
  projectTech,
  type TemplateProps,
} from "./shared";

/** Label column + content column, repeated down the page. */
function Row({ id, titleId, Tag, label, children }: { id?: string; titleId: string; Tag: "h2" | "h3"; label: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={titleId} className="t-border grid gap-4 border-t py-9 @2xl:grid-cols-[150px_minmax(0,1fr)] @2xl:gap-8">
      <Tag id={titleId} className="t-display flex items-center gap-2 text-sm font-semibold">
        <span aria-hidden className="h-2 w-2 shrink-0" style={{ background: "var(--t-accent)" }} />
        {label}
      </Tag>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** Type-first minimal layout: Plain Text, Swiss. */
export function MinimalTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const contacts = contactLinks(view);

  return (
    <TemplateRoot theme={theme} compact={compact} view={view}>
      <div className="mx-auto max-w-3xl px-6 py-12 @2xl:py-20">
        <header id={id("intro")}>
          <div className="flex flex-wrap items-start justify-between gap-6">
            <span aria-hidden className="block h-10 w-10" style={{ background: "var(--t-accent)" }} />
            <SectionNav
              view={view}
              hasContact={contacts.length > 0}
              id={id}
              className="t-display t-muted flex flex-wrap gap-x-5 gap-y-1 text-sm"
              linkClassName="underline decoration-[var(--t-border)] underline-offset-4 transition-colors hover:text-[var(--t-text)] hover:decoration-[var(--t-accent)]"
            />
          </div>
          <Title className="t-display mt-10 text-4xl leading-[1.05] font-semibold tracking-tight text-balance @2xl:text-6xl">{view.name || "Your name"}</Title>
          {view.headline ? <p className="t-muted mt-4 max-w-2xl text-lg leading-8">{view.headline}</p> : null}
          {view.profession || view.location ? (
            <p className="t-display mt-4 text-sm">
              {[view.profession, view.location].filter(Boolean).join(" / ")}
            </p>
          ) : null}
        </header>

        <div className="mt-12">
          {view.summary ? (
            <Row titleId={id("about-title")} Tag={Section} label="About">
              <p className="text-[15px] leading-7 whitespace-pre-line">{view.summary}</p>
            </Row>
          ) : null}

          {view.projects.length > 0 ? (
            <Row id={id("work")} titleId={id("work-title")} Tag={Section} label="Work">
              <ul className="space-y-6">
                {view.projects.map((project) => {
                  const tech = projectTech(project);
                  return (
                    <li key={project.id || project.name}>
                      <Item className="font-semibold">{project.name}</Item>
                      {project.description ? <p className="t-muted mt-1 text-[15px] leading-7 whitespace-pre-line">{project.description}</p> : null}
                      {tech.length > 0 ? <p className="t-muted mt-1 text-sm">{tech.join(", ")}</p> : null}
                      <ProjectLinks project={project} className="mt-1.5 text-sm" linkClassName="t-link underline decoration-1" />
                    </li>
                  );
                })}
              </ul>
            </Row>
          ) : null}

          {view.experience.length > 0 ? (
            <Row id={id("experience")} titleId={id("experience-title")} Tag={Section} label="Experience">
              <ul className="space-y-6">
                {view.experience.map((item) => (
                  <li key={item.id || `${item.role}-${item.company}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <Item className="font-semibold">
                        {item.role || item.company}
                        {item.role && item.company ? <span className="t-muted font-normal">, {item.company}</span> : null}
                      </Item>
                      {item.period ? <span className="t-muted text-sm">{item.period}</span> : null}
                    </div>
                    {item.description ? <p className="t-muted mt-1 text-[15px] leading-7 whitespace-pre-line">{item.description}</p> : null}
                  </li>
                ))}
              </ul>
            </Row>
          ) : null}

          {view.education.length > 0 ? (
            <Row titleId={id("education-title")} Tag={Section} label="Education">
              <ul className="space-y-3">
                {view.education.map((item) => (
                  <li key={item.id || `${item.degree}-${item.school}`} className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span>
                      <span className="font-semibold">{item.degree || item.school}</span>
                      {item.degree && item.school ? <span className="t-muted">, {item.school}</span> : null}
                    </span>
                    {item.period ? <span className="t-muted text-sm">{item.period}</span> : null}
                  </li>
                ))}
              </ul>
            </Row>
          ) : null}

          {view.skills.length > 0 ? (
            <Row titleId={id("skills-title")} Tag={Section} label="Skills">
              <p className="text-[15px] leading-7">{view.skills.join(", ")}</p>
            </Row>
          ) : null}

          {contacts.length > 0 ? (
            <Row id={id("contact")} titleId={id("contact-title")} Tag={Section} label="Contact">
              <ul className="space-y-2 text-[15px]">
                {contacts.map((contact) => (
                  <li key={contact.key} className="flex flex-wrap gap-x-3">
                    <span className="t-muted w-20 shrink-0">{contact.label}</span>
                    <a href={contact.href} {...externalProps(contact.external)} className="t-link min-w-0 truncate underline decoration-1">
                      {contact.display}
                    </a>
                  </li>
                ))}
              </ul>
            </Row>
          ) : null}
        </div>

        <Footer view={view} className="t-border border-t pt-6" />
      </div>
    </TemplateRoot>
  );
}
