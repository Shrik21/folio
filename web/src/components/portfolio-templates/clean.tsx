import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import {
  Avatar,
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

/** Clean Professional: a light, editorial page that suits every profession. */
export function CleanTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const email = validEmail(view.email);
  const contacts = contactLinks(view);

  return (
    <TemplateRoot theme={theme} compact={compact} view={view}>
      <div className="mx-auto max-w-5xl px-5 @2xl:px-10">
        <header className="t-border flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b py-5">
          <a href={`#${id("intro")}`} className="t-display text-lg font-semibold tracking-tight">
            {view.name || "Portfolio"}
          </a>
          <SectionNav view={view} hasContact={contacts.length > 0} id={id} className="t-muted flex flex-wrap gap-x-5 gap-y-1 text-sm" linkClassName="transition-opacity hover:opacity-70" />
        </header>

        <section id={id("intro")} className="grid gap-8 py-12 @2xl:grid-cols-[minmax(0,1fr)_auto] @2xl:items-center @2xl:gap-12 @3xl:py-24">
          <div className="min-w-0">
            {view.profession ? <p className="t-accent text-sm font-semibold">{view.profession}</p> : null}
            <Title className="t-display mt-3 text-[2.5rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance @2xl:text-6xl">{view.name || "Your name"}</Title>
            {view.headline ? <p className="mt-5 max-w-2xl text-lg leading-relaxed opacity-85 @2xl:text-xl">{view.headline}</p> : null}
            {view.summary ? <p className="t-muted mt-5 max-w-2xl text-[15px] leading-7 whitespace-pre-line">{view.summary}</p> : null}
            {email || view.location ? (
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                {email ? (
                  <a href={`mailto:${email}`} className="t-ink inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-transform hover:-translate-y-px">
                    <Mail className="h-4 w-4" aria-hidden /> Get in touch
                  </a>
                ) : null}
                {view.location ? (
                  <span className="t-muted inline-flex items-center gap-1.5 text-sm">
                    <MapPin className="h-4 w-4" aria-hidden /> {view.location}
                  </span>
                ) : null}
              </div>
            ) : null}
          </div>
          <div className="order-first @2xl:order-none">
            <Avatar view={view} className="h-24 w-24 rounded-full @2xl:h-44 @2xl:w-44" initialsClassName="text-3xl @2xl:text-5xl" />
          </div>
        </section>

        {view.projects.length > 0 ? (
          <section id={id("work")} aria-labelledby={id("work-title")} className="t-border border-t py-12 @3xl:py-20">
            <Section id={id("work-title")} className="t-display text-2xl font-semibold tracking-tight @2xl:text-3xl">
              Selected work
            </Section>
            <div className="mt-8 grid gap-5 @2xl:grid-cols-2">
              {view.projects.map((project, index) => (
                <article key={project.id || project.name} className="t-border t-surface flex flex-col rounded-2xl border p-6 transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(22,32,58,0.35)]">
                  <p className="t-muted font-mono text-xs" aria-hidden>
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <Item className="mt-3 text-xl font-semibold tracking-tight">{project.name}</Item>
                  {project.description ? <p className="t-muted mt-2 text-[15px] leading-7 whitespace-pre-line">{project.description}</p> : null}
                  <TagList items={projectTech(project)} label="Tools used" className="mt-4" itemClassName="t-surface-alt rounded-full px-2.5 py-1 text-xs" />
                  <ProjectLinks project={project} className="mt-auto pt-5 text-sm font-semibold" linkClassName="t-link" />
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {view.experience.length > 0 ? (
          <section id={id("experience")} aria-labelledby={id("experience-title")} className="t-border border-t py-12 @3xl:py-20">
            <Section id={id("experience-title")} className="t-display text-2xl font-semibold tracking-tight @2xl:text-3xl">
              Experience
            </Section>
            <ol className="mt-8 space-y-8 border-l-2 pl-6" style={{ borderColor: "color-mix(in oklab, var(--t-accent) 22%, transparent)" }}>
              {view.experience.map((item) => (
                <li key={item.id || `${item.role}-${item.company}`} className="relative">
                  <span aria-hidden className="absolute top-1.5 -left-[31px] h-3 w-3 rounded-full" style={{ background: "var(--t-accent)", boxShadow: "0 0 0 4px var(--t-bg)" }} />
                  {item.period ? <p className="t-muted text-sm">{item.period}</p> : null}
                  <Item className="mt-1 text-lg font-semibold">
                    {item.role || item.company}
                    {item.role && item.company ? <span className="t-muted font-normal"> · {item.company}</span> : null}
                  </Item>
                  {item.description ? <p className="t-muted mt-2 max-w-3xl text-[15px] leading-7 whitespace-pre-line">{item.description}</p> : null}
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {view.education.length > 0 || view.skills.length > 0 ? (
          <div className="t-border grid gap-12 border-t py-12 @3xl:grid-cols-2 @3xl:py-20">
            {view.education.length > 0 ? (
              <section aria-labelledby={id("education-title")}>
                <Section id={id("education-title")} className="t-display text-2xl font-semibold tracking-tight">
                  Education
                </Section>
                <ul className="mt-6 space-y-5">
                  {view.education.map((item) => (
                    <li key={item.id || `${item.degree}-${item.school}`}>
                      <p className="font-semibold">{item.degree || item.school}</p>
                      {item.degree && item.school ? <p className="t-muted text-[15px]">{item.school}</p> : null}
                      {item.period ? <p className="t-muted mt-0.5 text-sm">{item.period}</p> : null}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            {view.skills.length > 0 ? (
              <section aria-labelledby={id("skills-title")}>
                <Section id={id("skills-title")} className="t-display text-2xl font-semibold tracking-tight">
                  Skills
                </Section>
                <TagList
                  items={view.skills}
                  label="Skills"
                  className="mt-6 gap-2"
                  itemClassName="t-accent rounded-full px-3 py-1.5 text-sm font-medium [background:color-mix(in_oklab,var(--t-accent)_9%,var(--t-bg))]"
                />
              </section>
            ) : null}
          </div>
        ) : null}

        {contacts.length > 0 ? (
          <section id={id("contact")} aria-labelledby={id("contact-title")} className="py-12 @3xl:py-20">
            <div className="t-surface-alt rounded-3xl p-7 @2xl:p-12">
              <Section id={id("contact-title")} className="t-display text-3xl font-semibold tracking-tight @2xl:text-4xl">
                Let&apos;s connect
              </Section>
              <ul className="mt-8 grid gap-3 @2xl:grid-cols-2">
                {contacts.map((contact) => (
                  <li key={contact.key}>
                    <a
                      href={contact.href}
                      {...externalProps(contact.external)}
                      className="t-bg group flex min-h-16 items-center justify-between gap-4 rounded-2xl px-5 py-3 transition-shadow hover:shadow-[0_12px_30px_-20px_rgba(22,32,58,0.45)]"
                    >
                      <span className="min-w-0">
                        <span className="t-muted block text-xs">{contact.label}</span>
                        <span className="block truncate font-medium">{contact.display}</span>
                      </span>
                      <ArrowUpRight className="t-muted h-4 w-4 shrink-0" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <Footer view={view} className="t-border border-t py-6" />
      </div>
    </TemplateRoot>
  );
}
