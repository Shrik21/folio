import { ArrowUpRight, MapPin } from "lucide-react";
import {
  Avatar,
  Footer,
  ProjectLinks,
  SectionNav,
  TagList,
  TemplateRoot,
  contactLinks,
  coverStyle,
  externalProps,
  headingTags,
  idMaker,
  projectTech,
  validEmail,
  type TemplateProps,
} from "./shared";

/** Project-first grid with generated covers: Gallery, App Showcase. */
export function GalleryTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const email = validEmail(view.email);
  const contacts = contactLinks(view);
  const sectionTitle = "t-display text-2xl font-semibold tracking-tight @2xl:text-3xl";

  return (
    <TemplateRoot theme={theme} compact={compact} view={view}>
      <div className="mx-auto max-w-6xl px-5 @2xl:px-10">
        <header className="flex flex-wrap items-center justify-between gap-4 py-6">
          <a href={`#${id("intro")}`} className="t-display text-lg font-semibold tracking-tight">
            {view.name || "Portfolio"}
          </a>
          <SectionNav view={view} hasContact={contacts.length > 0} id={id} className="t-muted flex flex-wrap gap-x-5 gap-y-1 text-sm" linkClassName="transition-colors hover:text-[var(--t-text)]" />
        </header>

        <section id={id("intro")} className="grid gap-8 py-10 @3xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] @3xl:items-end @3xl:py-16">
          <div>
            {view.profession ? <p className="t-accent text-sm font-semibold">{view.profession}</p> : null}
            <Title className="t-display mt-3 text-[2.7rem] leading-[1] font-semibold tracking-[-0.035em] text-balance @2xl:text-7xl">
              {view.headline ? (
                <>
                  <span className="sr-only">{view.name ? `${view.name}: ` : ""}</span>
                  {view.headline}
                </>
              ) : (
                view.name || "Your name"
              )}
            </Title>
          </div>
          <div className="t-surface t-border t-radius flex items-center gap-4 border p-4">
            <Avatar view={view} className="t-radius-sm h-16 w-16 shrink-0" initialsClassName="text-xl" />
            <div className="min-w-0">
              <p className="truncate font-semibold">{view.name || "Your name"}</p>
              {view.location ? (
                <p className="t-muted mt-0.5 inline-flex items-center gap-1 text-sm">
                  <MapPin className="h-3.5 w-3.5" aria-hidden /> {view.location}
                </p>
              ) : null}
              {email ? (
                <a href={`mailto:${email}`} className="t-link mt-1 block truncate text-sm font-semibold">
                  {email}
                </a>
              ) : null}
            </div>
          </div>
        </section>

        {view.projects.length > 0 ? (
          <section id={id("work")} aria-labelledby={id("work-title")} className="pb-14">
            <div className="flex items-baseline justify-between gap-4">
              <Section id={id("work-title")} className={sectionTitle}>
                Selected work
              </Section>
              <p className="t-muted text-sm">{view.projects.length} projects</p>
            </div>
            <div className="mt-6 grid gap-5 @xl:grid-cols-2 @5xl:grid-cols-3">
              {view.projects.map((project, index) => (
                <article key={project.id || project.name} className="t-surface t-border t-radius group flex flex-col overflow-hidden border transition-transform hover:-translate-y-1">
                  <div className="t-cover flex aspect-[4/3] items-end p-5" style={coverStyle(index)} aria-hidden>
                    <span className="t-display text-6xl leading-none font-semibold opacity-90 mix-blend-multiply">{project.name.slice(0, 1)}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <Item className="t-display text-lg font-semibold">{project.name}</Item>
                    {project.description ? <p className="t-muted mt-1.5 text-[15px] leading-7 whitespace-pre-line">{project.description}</p> : null}
                    <TagList items={projectTech(project)} label="Tools used" className="mt-3" itemClassName="t-surface-alt rounded-full px-2.5 py-0.5 text-xs" />
                    <ProjectLinks project={project} className="mt-auto pt-4 text-sm font-semibold" linkClassName="t-link" />
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        <div className="t-border grid gap-12 border-t py-14 @3xl:grid-cols-2">
          {view.summary ? (
            <section aria-labelledby={id("about-title")}>
              <Section id={id("about-title")} className={sectionTitle}>
                About
              </Section>
              <p className="mt-4 text-lg leading-8 whitespace-pre-line">{view.summary}</p>
              {view.skills.length > 0 ? <TagList items={view.skills} label="Skills" className="mt-6 gap-2" itemClassName="t-chip px-3 py-1.5 text-sm" /> : null}
            </section>
          ) : view.skills.length > 0 ? (
            <section aria-labelledby={id("skills-title")}>
              <Section id={id("skills-title")} className={sectionTitle}>
                Skills
              </Section>
              <TagList items={view.skills} label="Skills" className="mt-4 gap-2" itemClassName="t-chip px-3 py-1.5 text-sm" />
            </section>
          ) : null}

          {view.experience.length > 0 || view.education.length > 0 ? (
            <section id={view.experience.length > 0 ? id("experience") : undefined} aria-labelledby={id("experience-title")}>
              <Section id={id("experience-title")} className={sectionTitle}>
                {view.experience.length > 0 && view.education.length > 0 ? "Experience & education" : view.experience.length > 0 ? "Experience" : "Education"}
              </Section>
              <ol className="mt-4">
                {[...view.experience.map((item) => ({ key: item.id || item.role, title: item.role || item.company, place: item.role ? item.company : "", period: item.period, body: item.description })),
                  ...view.education.map((item) => ({ key: item.id || item.degree, title: item.degree || item.school, place: item.degree ? item.school : "", period: item.period, body: "" }))].map((entry) => (
                  <li key={entry.key} className="t-border border-b py-4 last:border-b-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <Item className="font-semibold">
                        {entry.title}
                        {entry.place ? <span className="t-muted font-normal"> · {entry.place}</span> : null}
                      </Item>
                      {entry.period ? <span className="t-muted text-sm">{entry.period}</span> : null}
                    </div>
                    {entry.body ? <p className="t-muted mt-1 text-[15px] leading-7 whitespace-pre-line">{entry.body}</p> : null}
                  </li>
                ))}
              </ol>
            </section>
          ) : null}
        </div>

        {contacts.length > 0 ? (
          <section id={id("contact")} aria-labelledby={id("contact-title")} className="t-ink t-radius my-6 p-8 @2xl:p-12">
            <Section id={id("contact-title")} className="t-display text-3xl font-semibold tracking-tight @2xl:text-5xl">
              Have a project in mind?
            </Section>
            <ul className="mt-8 flex flex-wrap gap-3">
              {contacts.map((contact) => (
                <li key={contact.key}>
                  <a
                    href={contact.href}
                    {...externalProps(contact.external)}
                    className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-[color-mix(in_oklab,var(--t-on-ink)_30%,transparent)] px-4 text-sm transition-colors hover:bg-[color-mix(in_oklab,var(--t-on-ink)_12%,transparent)]"
                  >
                    <span className="truncate">{contact.key === "email" || contact.key === "phone" ? contact.display : contact.label}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <Footer view={view} className="py-6" />
      </div>
    </TemplateRoot>
  );
}
