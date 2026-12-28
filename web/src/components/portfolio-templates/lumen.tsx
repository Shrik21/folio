import {
  Avatar,
  Footer,
  ProjectLinks,
  SectionNav,
  TagList,
  TemplateRoot,
  contactLinks,
  headingTags,
  idMaker,
  projectTech,
  validEmail,
  type TemplateProps,
} from "./shared";

/** Lumen: warm paper bento tiles for product designers. */
export function LumenTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const email = validEmail(view.email);
  const contacts = contactLinks(view);

  return (
    <TemplateRoot theme={theme} compact={compact} view={view}>
      <div className="mx-auto max-w-6xl px-4 py-6 @2xl:px-8 @2xl:py-10">
        <header className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1 text-sm">
          <SectionNav view={view} hasContact={contacts.length > 0} id={id} className="t-muted flex gap-4" linkClassName="hover:opacity-70" />
          <p className="t-accent text-xs font-semibold tracking-[0.16em] uppercase">Lumen</p>
        </header>

        <div className="grid gap-3 @2xl:grid-cols-3">
          <section id={id("intro")} className="t-surface t-border rounded-[28px] border p-6 @2xl:col-span-2 @2xl:p-8">
            {view.profession ? <p className="t-accent text-xs font-semibold tracking-[0.16em] uppercase">{view.profession}</p> : null}
            <Title className="t-display mt-3 text-[2.3rem] leading-[1.02] font-semibold tracking-tight @2xl:text-5xl">{view.name || "Your name"}</Title>
            {view.headline ? <p className="mt-4 text-lg opacity-85">{view.headline}</p> : null}
            {view.location ? <p className="t-muted mt-2 text-sm">{view.location}</p> : null}
            {email ? (
              <a className="t-link mt-3 inline-block text-sm" href={`mailto:${email}`}>
                {email}
              </a>
            ) : null}
          </section>
          <div className="t-ink grid place-items-center rounded-[28px] p-6">
            <Avatar view={view} className="h-28 w-28 rounded-[24px]" initialsClassName="text-4xl" />
          </div>

          {view.summary ? (
            <section className="t-surface t-border rounded-[28px] border p-6 @2xl:col-span-3">
              <Section className="t-display text-2xl font-semibold">About</Section>
              <p className="t-muted mt-3 leading-7 whitespace-pre-line">{view.summary}</p>
            </section>
          ) : null}

          {view.projects.map((project, index) => (
            <article key={project.id} id={index === 0 ? id("work") : undefined} className="t-surface t-border rounded-[28px] border p-5">
              <p className="t-muted text-xs">{String(index + 1).padStart(2, "0")}</p>
              <Item className="t-display mt-2 text-xl font-semibold">{project.name}</Item>
              {project.description ? <p className="t-muted mt-2 text-sm leading-6">{project.description}</p> : null}
              <TagList items={projectTech(project)} label="Technologies" className="mt-3" itemClassName="t-chip px-2 py-0.5 text-[11px]" />
              <ProjectLinks project={project} className="t-accent mt-3 text-sm" />
            </article>
          ))}

          {view.skills.length > 0 ? (
            <section className="t-surface t-border rounded-[28px] border p-5">
              <Section className="t-display text-xl font-semibold">Skills</Section>
              <TagList items={view.skills} label="Skills" className="mt-4" itemClassName="t-chip px-2.5 py-1 text-xs" />
            </section>
          ) : null}

          {view.experience.length > 0 ? (
            <section id={id("experience")} className="t-surface t-border rounded-[28px] border p-6 @2xl:col-span-2">
              <Section className="t-display text-2xl font-semibold">Experience</Section>
              <ol className="mt-5 space-y-5">
                {view.experience.map((item) => (
                  <li key={item.id}>
                    <Item className="font-semibold">{item.role}</Item>
                    <p className="t-muted text-sm">
                      {[item.company, item.period].filter(Boolean).join(" · ")}
                    </p>
                    {item.description ? <p className="t-muted mt-2 text-sm leading-6">{item.description}</p> : null}
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {view.education.length > 0 ? (
            <section className="t-surface t-border rounded-[28px] border p-6">
              <Section className="t-display text-2xl font-semibold">Education</Section>
              <ul className="mt-4 space-y-3">
                {view.education.map((item) => (
                  <li key={item.id}>
                    <p className="font-semibold">{item.degree}</p>
                    <p className="t-muted text-sm">{item.school}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {contacts.length > 0 ? (
            <section id={id("contact")} className="t-surface t-border rounded-[28px] border p-6 @2xl:col-span-3">
              <Section className="t-display text-2xl font-semibold">Contact</Section>
              <ul className="mt-4 flex flex-wrap gap-4 text-sm">
                {contacts.map((link) => (
                  <li key={link.key}>
                    <a className="t-link" href={link.href}>
                      {link.display}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <Footer view={view} className="mt-6 px-1" />
      </div>
    </TemplateRoot>
  );
}
