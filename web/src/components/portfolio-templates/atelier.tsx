import {
  Footer,
  ProjectLinks,
  SectionNav,
  TagList,
  TemplateRoot,
  contactLinks,
  coverStyle,
  headingTags,
  idMaker,
  projectTech,
  validEmail,
  type TemplateProps,
} from "./shared";

/** Atelier: dark studio rail beside a mosaic of project plates. */
export function AtelierTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const email = validEmail(view.email);
  const contacts = contactLinks(view);

  return (
    <TemplateRoot theme={theme} compact={compact} view={view}>
      <div className="grid min-h-full @3xl:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="t-ink px-6 py-8 @3xl:sticky @3xl:top-0 @3xl:min-h-dvh">
          <p className="t-accent text-[11px] font-semibold tracking-[0.2em] uppercase">Atelier</p>
          <p className="t-display mt-6 text-3xl leading-tight font-semibold">{view.name || "Your name"}</p>
          {view.profession ? <p className="mt-2 text-sm opacity-70">{view.profession}</p> : null}
          {view.location ? <p className="mt-1 text-sm opacity-60">{view.location}</p> : null}
          <SectionNav view={view} hasContact={contacts.length > 0} id={id} className="mt-8 grid gap-2 text-sm" linkClassName="opacity-80 hover:opacity-100" />
          {email ? (
            <a className="t-accent mt-8 inline-block text-sm" href={`mailto:${email}`}>
              {email}
            </a>
          ) : null}
        </aside>

        <div className="px-5 py-10 @2xl:px-10">
          <section id={id("intro")}>
            <Title className="t-display max-w-3xl text-[2.2rem] leading-[1.05] font-semibold tracking-tight @2xl:text-5xl">{view.headline || view.name}</Title>
            {view.summary ? <p className="t-muted mt-5 max-w-2xl leading-7 whitespace-pre-line">{view.summary}</p> : null}
          </section>

          {view.projects.length > 0 ? (
            <section id={id("work")} className="mt-12">
              <Section className="t-accent text-xs font-semibold tracking-[0.18em] uppercase">Selected work</Section>
              <div className="mt-5 grid gap-4 @2xl:grid-cols-2">
                {view.projects.map((project, index) => (
                  <article key={project.id} className="t-surface t-border overflow-hidden rounded-2xl border">
                    <div className="t-cover h-28" style={coverStyle(index)} />
                    <div className="p-5">
                      <p className="t-accent t-display text-2xl">{String(index + 1).padStart(2, "0")}</p>
                      <Item className="mt-2 text-lg font-semibold">{project.name}</Item>
                      {project.description ? <p className="t-muted mt-2 text-sm leading-6">{project.description}</p> : null}
                      <TagList items={projectTech(project)} label="Technologies" className="mt-3" itemClassName="t-chip px-2 py-0.5 text-[11px]" />
                      <ProjectLinks project={project} className="t-accent mt-3 text-sm" />
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {view.experience.length > 0 ? (
            <section id={id("experience")} className="mt-12">
              <Section className="t-accent text-xs font-semibold tracking-[0.18em] uppercase">Experience</Section>
              <ol className="mt-5 space-y-5">
                {view.experience.map((item) => (
                  <li key={item.id}>
                    {item.period ? <p className="t-muted text-xs">{item.period}</p> : null}
                    <Item className="mt-1 font-semibold">{item.role}</Item>
                    {item.company ? <p className="text-sm opacity-80">{item.company}</p> : null}
                    {item.description ? <p className="t-muted mt-2 text-sm leading-6">{item.description}</p> : null}
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {view.skills.length > 0 ? (
            <section className="mt-12">
              <Section className="t-accent text-xs font-semibold tracking-[0.18em] uppercase">Practice</Section>
              <TagList items={view.skills} label="Skills" className="mt-4" itemClassName="text-sm" />
            </section>
          ) : null}

          {contacts.length > 0 ? (
            <section id={id("contact")} className="mt-12">
              <Section className="t-accent text-xs font-semibold tracking-[0.18em] uppercase">Contact</Section>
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

          <Footer view={view} className="mt-12" />
        </div>
      </div>
    </TemplateRoot>
  );
}
