import {
  Footer,
  ProjectLinks,
  SectionNav,
  TagList,
  TemplateRoot,
  contactLinks,
  headingTags,
  idMaker,
  validEmail,
  type TemplateProps,
} from "./shared";

/** Vanguard: navy masthead, champagne rules, career narrative first. */
export function VanguardTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const email = validEmail(view.email);
  const contacts = contactLinks(view);

  return (
    <TemplateRoot theme={theme} compact={compact} view={view}>
      <header className="t-ink">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm @2xl:px-10">
          <p className="tracking-[0.18em] uppercase">Vanguard</p>
          <SectionNav view={view} hasContact={contacts.length > 0} id={id} className="flex gap-4 opacity-80" linkClassName="hover:opacity-100" />
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 py-12 text-center @2xl:px-10 @2xl:py-16">
        <section id={id("intro")}>
          {view.profession ? <p className="t-accent text-xs font-semibold tracking-[0.2em] uppercase">{view.profession}</p> : null}
          <Title className="t-display mt-4 text-[2.5rem] leading-[1.05] font-semibold @2xl:text-5xl">{view.name || "Your name"}</Title>
          <span className="mx-auto mt-5 block h-px w-16 bg-[var(--t-highlight)]" aria-hidden />
          {view.headline ? <p className="mt-5 text-lg italic opacity-85">{view.headline}</p> : null}
          {view.summary ? <p className="t-muted mx-auto mt-4 max-w-xl leading-7 whitespace-pre-line">{view.summary}</p> : null}
          {view.location ? <p className="t-muted mt-4 text-sm">{view.location}</p> : null}
          {email ? (
            <a className="t-link mt-3 inline-block text-sm" href={`mailto:${email}`}>
              {email}
            </a>
          ) : null}
        </section>

        {view.experience.length > 0 ? (
          <section id={id("experience")} className="mt-14">
            <Section className="t-accent text-xs font-semibold tracking-[0.2em] uppercase">Experience</Section>
            <ol className="mt-8 space-y-8">
              {view.experience.map((item) => (
                <li key={item.id}>
                  <Item className="t-display text-2xl font-semibold">{item.role}</Item>
                  {item.company ? <p className="mt-1 text-sm">{item.company}</p> : null}
                  {item.period ? <p className="t-muted mt-1 text-sm">{item.period}</p> : null}
                  {item.description ? <p className="t-muted mt-3 leading-7">{item.description}</p> : null}
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {view.projects.length > 0 ? (
          <section id={id("work")} className="mt-14 text-left">
            <Section className="t-accent text-center text-xs font-semibold tracking-[0.2em] uppercase">Selected work</Section>
            <div className="mt-6 grid gap-4 @2xl:grid-cols-2">
              {view.projects.map((project, index) => (
                <article key={project.id} className="t-surface t-border rounded-xl border p-5">
                  <p className="t-accent t-mono text-xs">{String(index + 1).padStart(2, "0")}</p>
                  <Item className="mt-2 font-semibold">{project.name}</Item>
                  {project.description ? <p className="t-muted mt-2 text-sm leading-6">{project.description}</p> : null}
                  <ProjectLinks project={project} className="t-accent mt-3 text-sm" />
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {view.education.length > 0 ? (
          <section className="mt-14">
            <Section className="t-accent text-xs font-semibold tracking-[0.2em] uppercase">Education</Section>
            <ul className="mt-6 space-y-4">
              {view.education.map((item) => (
                <li key={item.id}>
                  <p className="font-semibold">{item.degree}</p>
                  <p className="t-muted text-sm">{item.school}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {view.skills.length > 0 ? (
          <section className="mt-14">
            <Section className="t-accent text-xs font-semibold tracking-[0.2em] uppercase">Capabilities</Section>
            <TagList items={view.skills} label="Skills" className="mt-5 justify-center" itemClassName="t-chip px-3 py-1 text-sm" />
          </section>
        ) : null}

        {contacts.length > 0 ? (
          <section id={id("contact")} className="mt-14">
            <Section className="t-display text-3xl font-semibold">Correspondence</Section>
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

        <Footer view={view} className="mt-14 justify-center" />
      </div>
    </TemplateRoot>
  );
}
