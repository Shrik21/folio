import type { ReactNode } from "react";
import {
  Footer,
  ProjectLinks,
  TemplateRoot,
  contactLinks,
  externalProps,
  headingTags,
  idMaker,
  projectTech,
  type TemplateProps,
} from "./shared";

function CvSection({ id, titleId, Tag, title, children }: { id?: string; titleId: string; Tag: "h2" | "h3"; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={titleId} className="mt-10">
      <Tag id={titleId} className="t-accent t-small-caps t-border border-b pb-1.5 text-lg font-semibold tracking-[0.08em]">
        {title}
      </Tag>
      <div className="mt-4">{children}</div>
    </section>
  );
}

/** Traditional CV: Research Scientist, Academic CV. */
export function AcademicTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const contacts = contactLinks(view);

  return (
    <TemplateRoot theme={theme} compact={compact} view={view}>
      <div className="mx-auto max-w-4xl px-6 py-14 @2xl:px-12 @2xl:py-20">
        <header id={id("intro")} className="text-center">
          <Title className="t-display text-4xl leading-tight font-semibold tracking-tight @2xl:text-6xl">{view.name || "Your name"}</Title>
          {view.headline ? <p className="t-display t-muted mt-3 text-xl italic">{view.headline}</p> : null}
          {view.profession ? <p className="t-small-caps mt-2 text-sm tracking-[0.1em]">{view.profession}</p> : null}
          {contacts.length > 0 || view.location ? (
            <p className="t-muted mt-5 flex flex-wrap justify-center gap-x-2 gap-y-1 text-[15px]">
              {view.location ? <span>{view.location}</span> : null}
              {contacts.map((contact, index) => (
                <span key={contact.key} className="inline-flex gap-2">
                  {view.location || index > 0 ? <span aria-hidden>·</span> : null}
                  <a href={contact.href} {...externalProps(contact.external)} className="t-link">
                    <span className="sr-only">{contact.label}: </span>
                    {contact.display}
                  </a>
                </span>
              ))}
            </p>
          ) : null}
          <div className="t-border mt-8 border-t-4 border-double" />
        </header>

        {view.summary ? (
          <CvSection titleId={id("profile-title")} Tag={Section} title="Profile">
            <p className="text-[17px] leading-8 whitespace-pre-line">{view.summary}</p>
          </CvSection>
        ) : null}

        {view.experience.length > 0 ? (
          <CvSection id={id("experience")} titleId={id("experience-title")} Tag={Section} title="Experience">
            <ul className="space-y-5">
              {view.experience.map((item) => (
                <li key={item.id || `${item.role}-${item.company}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                    <Item className="text-[17px] font-semibold">
                      {item.role || item.company}
                      {item.role && item.company ? <span className="font-normal italic">, {item.company}</span> : null}
                    </Item>
                    {item.period ? <span className="t-muted text-[15px] tabular-nums">{item.period}</span> : null}
                  </div>
                  {item.description ? <p className="t-muted mt-1 text-[16px] leading-7 whitespace-pre-line">{item.description}</p> : null}
                </li>
              ))}
            </ul>
          </CvSection>
        ) : null}

        {view.education.length > 0 ? (
          <CvSection titleId={id("education-title")} Tag={Section} title="Education">
            <ul className="space-y-3">
              {view.education.map((item) => (
                <li key={item.id || `${item.degree}-${item.school}`} className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <span className="text-[17px]">
                    <span className="font-semibold">{item.degree || item.school}</span>
                    {item.degree && item.school ? <span className="italic">, {item.school}</span> : null}
                  </span>
                  {item.period ? <span className="t-muted text-[15px] tabular-nums">{item.period}</span> : null}
                </li>
              ))}
            </ul>
          </CvSection>
        ) : null}

        {view.projects.length > 0 ? (
          <CvSection id={id("work")} titleId={id("work-title")} Tag={Section} title="Selected work">
            <ol className="space-y-5">
              {view.projects.map((project, index) => {
                const tech = projectTech(project);
                return (
                  <li key={project.id || project.name} className="grid grid-cols-[2.5rem_minmax(0,1fr)]">
                    <span className="t-muted tabular-nums" aria-hidden>
                      [{index + 1}]
                    </span>
                    <div>
                      <Item className="text-[17px] font-semibold">{project.name}</Item>
                      {project.description ? <p className="t-muted mt-0.5 text-[16px] leading-7 whitespace-pre-line">{project.description}</p> : null}
                      {tech.length > 0 ? <p className="t-muted mt-0.5 text-[15px] italic">{tech.join(", ")}</p> : null}
                      <ProjectLinks project={project} className="mt-1 text-[15px]" linkClassName="t-link" />
                    </div>
                  </li>
                );
              })}
            </ol>
          </CvSection>
        ) : null}

        {view.skills.length > 0 ? (
          <CvSection titleId={id("skills-title")} Tag={Section} title="Skills">
            <p className="text-[17px] leading-8">{view.skills.join(" · ")}</p>
          </CvSection>
        ) : null}

        {contacts.length > 0 ? (
          <CvSection id={id("contact")} titleId={id("contact-title")} Tag={Section} title="Contact">
            <ul className="grid gap-1.5 text-[16px] @xl:grid-cols-2">
              {contacts.map((contact) => (
                <li key={contact.key} className="flex gap-3">
                  <span className="t-small-caps t-muted w-20 shrink-0">{contact.label}</span>
                  <a href={contact.href} {...externalProps(contact.external)} className="t-link min-w-0 truncate">
                    {contact.display}
                  </a>
                </li>
              ))}
            </ul>
          </CvSection>
        ) : null}

        <Footer view={view} className="t-border mt-14 border-t pt-6" />
      </div>
    </TemplateRoot>
  );
}
