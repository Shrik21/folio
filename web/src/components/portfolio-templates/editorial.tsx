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
  validEmail,
  type TemplateProps,
} from "./shared";

/** Magazine layout: Editorial, Counsel. */
export function EditorialTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const email = validEmail(view.email);
  const contacts = contactLinks(view);
  const year = new Date().getFullYear();
  const dateline = [view.profession, view.location, `Portfolio ${year}`].filter(Boolean);
  const sectionTitle = "t-display text-3xl font-semibold tracking-tight @2xl:text-4xl";
  const kicker = "t-accent t-small-caps text-sm font-semibold";

  return (
    <TemplateRoot theme={theme} compact={compact} view={view}>
      <div className="mx-auto max-w-6xl px-5 @2xl:px-10">
        <header id={id("intro")} className="pt-8 @2xl:pt-12">
          <div className="t-border t-muted flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y py-2.5 text-xs">
            <p className="t-small-caps flex flex-wrap gap-x-3">
              {dateline.map((part, index) => (
                <span key={part}>
                  {index > 0 ? <span aria-hidden className="mr-3">·</span> : null}
                  {part}
                </span>
              ))}
            </p>
            <SectionNav view={view} hasContact={contacts.length > 0} id={id} className="t-small-caps flex gap-4" linkClassName="transition-opacity hover:opacity-70" />
          </div>
          <Title className="t-display py-8 text-[3rem] leading-[0.95] font-semibold tracking-[-0.03em] text-balance @2xl:py-12 @2xl:text-[5.5rem] @5xl:text-[6.5rem]">
            {view.name || "Your name"}
          </Title>
          {view.headline ? <p className="t-display t-border border-t pt-5 pb-2 text-xl leading-snug italic @2xl:text-2xl">{view.headline}</p> : null}
          <div className="t-border mt-6 border-t-4 border-double" />
        </header>

        {view.summary || email || view.skills.length > 0 ? (
          <section className="grid gap-10 py-12 @3xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] @3xl:py-16">
            {view.summary ? <p className="text-xl leading-9 whitespace-pre-line @2xl:text-2xl @2xl:leading-10">{view.summary}</p> : <div />}
            <aside className="t-border t-surface-alt h-fit border p-6" aria-label="At a glance">
              <p className={kicker}>At a glance</p>
              {view.location ? <p className="mt-3 text-sm">{view.location}</p> : null}
              {view.skills.length > 0 ? <p className="t-muted mt-3 text-sm leading-7">{view.skills.join(" · ")}</p> : null}
              {email ? (
                <a href={`mailto:${email}`} className="t-button mt-5">
                  Write to me
                </a>
              ) : null}
            </aside>
          </section>
        ) : null}

        {view.projects.length > 0 ? (
          <section id={id("work")} aria-labelledby={id("work-title")} className="t-border border-t py-12 @3xl:py-16">
            <p className={kicker}>Features</p>
            <Section id={id("work-title")} className={sectionTitle}>
              Selected work
            </Section>
            <div className="mt-8 grid gap-x-12 @3xl:grid-cols-2">
              {view.projects.map((project, index) => {
                const tech = projectTech(project);
                return (
                  <article key={project.id || project.name} className="t-border grid grid-cols-[auto_minmax(0,1fr)] gap-5 border-t py-7">
                    <p className="t-display t-accent text-5xl leading-none font-semibold" aria-hidden>
                      {index + 1}
                    </p>
                    <div className="min-w-0">
                      <Item className="t-display text-2xl leading-tight font-semibold">{project.name}</Item>
                      {project.description ? <p className="t-muted mt-2 text-[16px] leading-7 whitespace-pre-line">{project.description}</p> : null}
                      {tech.length > 0 ? <p className="t-small-caps t-muted mt-3 text-sm">{tech.join(" · ")}</p> : null}
                      <ProjectLinks project={project} className="mt-3 text-sm font-semibold" linkClassName="t-link" />
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ) : null}

        {view.experience.length > 0 ? (
          <section id={id("experience")} aria-labelledby={id("experience-title")} className="t-border border-t py-12 @3xl:py-16">
            <p className={kicker}>Career</p>
            <Section id={id("experience-title")} className={sectionTitle}>
              Experience
            </Section>
            <ol className="mt-8">
              {view.experience.map((item) => (
                <li key={item.id || `${item.role}-${item.company}`} className="t-border grid gap-x-10 gap-y-1 border-t py-6 @2xl:grid-cols-[180px_minmax(0,1fr)]">
                  <p className="t-small-caps t-muted text-sm">{item.period}</p>
                  <div>
                    <Item className="t-display text-xl font-semibold">
                      {item.role || item.company}
                      {item.role && item.company ? <span className="font-normal italic">, {item.company}</span> : null}
                    </Item>
                    {item.description ? <p className="t-muted mt-2 max-w-3xl text-[16px] leading-7 whitespace-pre-line">{item.description}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {view.education.length > 0 ? (
          <section aria-labelledby={id("education-title")} className="t-border border-t py-12">
            <p className={kicker}>Studies</p>
            <Section id={id("education-title")} className={sectionTitle}>
              Education
            </Section>
            <ul className="mt-6 grid gap-6 @2xl:grid-cols-2">
              {view.education.map((item) => (
                <li key={item.id || `${item.degree}-${item.school}`}>
                  <p className="t-display text-lg font-semibold">{item.degree || item.school}</p>
                  {item.degree && item.school ? <p className="t-muted italic">{item.school}</p> : null}
                  {item.period ? <p className="t-small-caps t-muted mt-1 text-sm">{item.period}</p> : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {contacts.length > 0 ? (
          <section id={id("contact")} aria-labelledby={id("contact-title")} className="t-border border-t py-14 text-center @3xl:py-20">
            <p className={kicker}>Correspondence</p>
            <Section id={id("contact-title")} className="t-display mt-2 text-4xl font-semibold tracking-tight @2xl:text-6xl">
              Let&apos;s talk
            </Section>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3">
              {contacts.map((contact) => (
                <li key={contact.key}>
                  <a href={contact.href} {...externalProps(contact.external)} className="t-link text-lg underline decoration-1 underline-offset-[6px]">
                    <span className="sr-only">{contact.label}: </span>
                    {contact.display}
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
