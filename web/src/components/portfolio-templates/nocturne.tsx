import {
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

/** Nocturne: a night reading room for engineers, without a terminal costume. */
export function NocturneTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const email = validEmail(view.email);
  const contacts = contactLinks(view);
  const current = view.experience[0];

  return (
    <TemplateRoot theme={theme} compact={compact} view={view}>
      <div className="mx-auto max-w-5xl px-5 @2xl:px-10">
        <header className="flex flex-wrap items-center justify-between gap-3 py-6 text-sm">
          <p className="t-accent t-mono text-xs tracking-[0.2em] uppercase">Nocturne</p>
          <SectionNav view={view} hasContact={contacts.length > 0} id={id} className="t-muted flex gap-4" linkClassName="hover:opacity-70" />
        </header>

        <section id={id("intro")} className="py-8 @2xl:py-12">
          {view.profession ? <p className="t-muted text-sm">{view.profession}</p> : null}
          <Title className="t-display mt-3 text-[2.6rem] leading-[1.02] font-semibold tracking-tight @2xl:text-6xl">{view.name || "Your name"}</Title>
          {view.headline ? <p className="mt-4 max-w-2xl text-lg opacity-85">{view.headline}</p> : null}
          {view.summary ? <p className="t-muted mt-4 max-w-2xl leading-7 whitespace-pre-line">{view.summary}</p> : null}
          {email ? (
            <a className="t-link mt-5 inline-block" href={`mailto:${email}`}>
              {email}
            </a>
          ) : null}
        </section>

        <dl className="t-border grid gap-4 border-y py-5 text-sm @2xl:grid-cols-3">
          {view.location ? (
            <div>
              <dt className="t-muted text-xs uppercase">Based</dt>
              <dd className="mt-1">{view.location}</dd>
            </div>
          ) : null}
          {view.profession ? (
            <div>
              <dt className="t-muted text-xs uppercase">Focus</dt>
              <dd className="mt-1">{view.profession}</dd>
            </div>
          ) : null}
          {current?.company ? (
            <div>
              <dt className="t-muted text-xs uppercase">Now</dt>
              <dd className="mt-1">{current.company}</dd>
            </div>
          ) : null}
        </dl>

        {view.projects.length > 0 ? (
          <section id={id("work")} className="py-12">
            <Section className="t-display text-3xl font-semibold">Dossier</Section>
            <ol className="mt-6 divide-y divide-[var(--t-border)]">
              {view.projects.map((project, index) => (
                <li key={project.id} className="grid gap-3 py-5 @2xl:grid-cols-[3rem_minmax(0,1fr)_minmax(0,0.7fr)]">
                  <p className="t-accent t-mono text-sm">{String(index + 1).padStart(2, "0")}</p>
                  <div>
                    <Item className="font-semibold">{project.name}</Item>
                    {project.description ? <p className="t-muted mt-2 text-sm leading-6">{project.description}</p> : null}
                    <ProjectLinks project={project} className="t-accent mt-3 text-sm" />
                  </div>
                  <TagList items={projectTech(project)} label="Technologies" className="@2xl:justify-end" itemClassName="t-chip px-2 py-0.5 text-[11px]" />
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {view.experience.length > 0 ? (
          <section id={id("experience")} className="t-border border-t py-12">
            <Section className="t-display text-3xl font-semibold">Experience</Section>
            <ol className="mt-6 space-y-6">
              {view.experience.map((item) => (
                <li key={item.id} className="relative pl-6">
                  <span className="t-fill absolute top-2 left-0 h-2.5 w-2.5 rounded-full" aria-hidden />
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

        {view.skills.length > 0 ? (
          <section className="t-border border-t py-12">
            <Section className="t-display text-3xl font-semibold">Skills</Section>
            <TagList items={view.skills} label="Skills" className="mt-6" itemClassName="t-chip px-3 py-1.5 text-sm" />
          </section>
        ) : null}

        {contacts.length > 0 ? (
          <section id={id("contact")} className="t-border border-t py-12">
            <Section className="t-display text-3xl font-semibold">Contact</Section>
            <ul className="mt-5 space-y-2 text-sm">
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

        <Footer view={view} className="t-border border-t py-6" />
      </div>
    </TemplateRoot>
  );
}
