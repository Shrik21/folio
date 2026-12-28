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

/** Meridian: ivory magazine page with copper ink and a feature story. */
export function MeridianTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const email = validEmail(view.email);
  const contacts = contactLinks(view);
  const featured = view.projects[0];
  const rest = view.projects.slice(1);

  return (
    <TemplateRoot theme={theme} compact={compact} view={view}>
      <div className="mx-auto max-w-5xl px-5 @2xl:px-10">
        <header className="t-border flex flex-wrap items-center justify-between gap-3 border-b py-5 text-[11px] tracking-[0.14em] uppercase @2xl:tracking-[0.18em]">
          <p className="t-accent font-semibold">Meridian</p>
          <SectionNav view={view} hasContact={contacts.length > 0} id={id} className="t-muted flex flex-wrap gap-4" linkClassName="hover:opacity-70" />
        </header>

        <section id={id("intro")} className="grid gap-10 py-12 @2xl:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] @2xl:py-16">
          <div>
            {view.profession || view.location ? (
              <p className="t-accent text-sm font-semibold tracking-wide">{[view.profession, view.location].filter(Boolean).join(" · ")}</p>
            ) : null}
            <Title className="t-display mt-4 text-[2.6rem] leading-[0.98] font-semibold tracking-[-0.04em] @2xl:text-6xl">{view.name || "Your name"}</Title>
            {view.headline ? <p className="mt-5 max-w-xl text-lg leading-relaxed italic opacity-85">{view.headline}</p> : null}
            {view.summary ? <p className="t-muted mt-5 max-w-xl text-[15px] leading-7 whitespace-pre-line">{view.summary}</p> : null}
          </div>
          <aside className="t-surface t-border t-radius border p-5 shadow-[0_18px_40px_-28px_rgba(28,23,18,0.45)]">
            <Avatar view={view} className="h-16 w-16 rounded-full" initialsClassName="text-xl" />
            <dl className="mt-4 space-y-3 text-sm">
              {view.location ? (
                <div>
                  <dt className="t-muted text-xs tracking-wide uppercase">Based in</dt>
                  <dd>{view.location}</dd>
                </div>
              ) : null}
              {email ? (
                <div>
                  <dt className="t-muted text-xs tracking-wide uppercase">Email</dt>
                  <dd>
                    <a className="t-link" href={`mailto:${email}`}>
                      {email}
                    </a>
                  </dd>
                </div>
              ) : null}
            </dl>
          </aside>
        </section>

        {view.projects.length > 0 ? (
          <section id={id("work")} className="t-border border-t py-12">
            <Section className="t-display text-3xl font-semibold">Selected work</Section>
            {featured ? (
              <article className="t-surface-alt t-radius mt-8 grid gap-4 p-6 @2xl:grid-cols-[auto_minmax(0,1fr)] @2xl:p-8">
                <p className="t-display t-accent text-4xl">01</p>
                <div>
                  <Item className="t-display text-2xl font-semibold">{featured.name}</Item>
                  {featured.description ? <p className="t-muted mt-3 leading-7">{featured.description}</p> : null}
                  <TagList items={projectTech(featured)} label="Technologies" className="mt-4" itemClassName="t-chip px-2.5 py-1 text-xs" />
                  <ProjectLinks project={featured} className="t-accent mt-4 text-sm" />
                </div>
              </article>
            ) : null}
            {rest.length > 0 ? (
              <ol className="mt-6 divide-y divide-[var(--t-border)]">
                {rest.map((project, index) => (
                  <li key={project.id} className="grid gap-3 py-5 @2xl:grid-cols-[auto_minmax(0,1fr)]">
                    <p className="t-display t-accent text-2xl">{String(index + 2).padStart(2, "0")}</p>
                    <div>
                      <Item className="text-lg font-semibold">{project.name}</Item>
                      {project.description ? <p className="t-muted mt-2 text-sm leading-6">{project.description}</p> : null}
                      <ProjectLinks project={project} className="t-accent mt-3 text-sm" />
                    </div>
                  </li>
                ))}
              </ol>
            ) : null}
          </section>
        ) : null}

        {view.experience.length > 0 ? (
          <section id={id("experience")} className="t-border border-t py-12">
            <Section className="t-display text-3xl font-semibold">Experience</Section>
            <ol className="mt-8 space-y-6">
              {view.experience.map((item) => (
                <li key={item.id} className="grid gap-2 @2xl:grid-cols-[8rem_minmax(0,1fr)]">
                  {item.period ? <p className="t-muted text-sm">{item.period}</p> : <span />}
                  <div>
                    <Item className="font-semibold">{item.role}</Item>
                    {item.company ? <p className="t-accent text-sm">{item.company}</p> : null}
                    {item.description ? <p className="t-muted mt-2 text-sm leading-6">{item.description}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {view.education.length > 0 ? (
          <section className="t-border border-t py-12">
            <Section className="t-display text-3xl font-semibold">Education</Section>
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
          <section className="t-border border-t py-12">
            <Section className="t-display text-3xl font-semibold">Skills</Section>
            <TagList items={view.skills} label="Skills" className="mt-6" itemClassName="t-chip px-3 py-1.5 text-sm" />
          </section>
        ) : null}

        {contacts.length > 0 ? (
          <section id={id("contact")} className="t-ink t-radius mb-10 px-6 py-10 @2xl:px-10">
            <Section className="t-display text-3xl font-semibold">A note is enough.</Section>
            <p className="mt-3 max-w-lg text-sm leading-6 opacity-80">Write with a project, a role, or a question.</p>
            {email ? (
              <a className="mt-5 inline-block text-lg underline-offset-4 hover:underline" href={`mailto:${email}`}>
                {email}
              </a>
            ) : null}
          </section>
        ) : null}

        <Footer view={view} className="t-border border-t py-6" />
      </div>
    </TemplateRoot>
  );
}
