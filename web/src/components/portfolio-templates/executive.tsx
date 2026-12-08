import { Mail, MapPin } from "lucide-react";
import {
  Avatar,
  Footer,
  ProjectLinks,
  SectionNav,
  TemplateRoot,
  contactLinks,
  externalProps,
  headingTags,
  idMaker,
  validEmail,
  type TemplateProps,
} from "./shared";

/** Leadership-first layout with a dark masthead: Executive, Tech Lead. */
export function ExecutiveTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const email = validEmail(view.email);
  const contacts = contactLinks(view);
  const focus = view.skills.slice(0, 6);
  const sectionTitle = "t-display text-2xl font-semibold tracking-tight @2xl:text-3xl";

  return (
    <TemplateRoot theme={theme} compact={compact} view={view}>
      <div className="t-ink">
        <div className="mx-auto max-w-6xl px-5 @2xl:px-10">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[color-mix(in_oklab,var(--t-on-ink)_15%,transparent)] py-5">
            <a href={`#${id("intro")}`} className="t-display text-lg font-semibold">
              {view.name || "Portfolio"}
            </a>
            <SectionNav view={view} hasContact={contacts.length > 0} id={id} className="flex flex-wrap gap-x-5 gap-y-1 text-sm" linkClassName="underline-offset-4 hover:underline" />
          </header>
          <section id={id("intro")} className="grid gap-10 py-14 @3xl:grid-cols-[minmax(0,1fr)_auto] @3xl:items-center @3xl:py-20">
            <div>
              {view.profession ? <p className="t-highlight text-sm font-semibold tracking-[0.14em] uppercase">{view.profession}</p> : null}
              <Title className="t-display mt-4 text-[2.7rem] leading-[1.02] font-semibold tracking-tight text-balance @2xl:text-6xl">{view.name || "Your name"}</Title>
              {view.headline ? <p className="mt-5 max-w-2xl text-lg leading-8">{view.headline}</p> : null}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                {email ? (
                  <a href={`mailto:${email}`} className="t-button">
                    <Mail className="h-4 w-4" aria-hidden /> Get in touch
                  </a>
                ) : null}
                {view.location ? (
                  <span className="inline-flex items-center gap-1.5 text-sm">
                    <MapPin className="h-4 w-4" aria-hidden /> {view.location}
                  </span>
                ) : null}
              </div>
            </div>
            <div className="w-fit rounded-full p-1" style={{ background: "var(--t-highlight)" }}>
              <Avatar view={view} className="h-32 w-32 rounded-full border-4 border-[var(--t-ink)] @3xl:h-44 @3xl:w-44" initialsClassName="text-4xl" />
            </div>
          </section>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 @2xl:px-10">
        {focus.length > 0 ? (
          <section aria-labelledby={id("focus-title")} className="t-border flex flex-wrap items-center gap-x-6 gap-y-3 border-b py-6">
            <Section id={id("focus-title")} className="t-muted text-sm font-semibold">
              Focus areas
            </Section>
            <ul className="flex flex-wrap gap-2">
              {focus.map((skill) => (
                <li key={skill} className="t-border rounded-md border px-3 py-1.5 text-sm font-medium">
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {view.summary ? (
          <section aria-labelledby={id("profile-title")} className="py-14">
            <Section id={id("profile-title")} className="sr-only">
              Profile
            </Section>
            <blockquote className="t-display max-w-4xl border-l-4 pl-6 text-2xl leading-snug whitespace-pre-line @2xl:text-3xl" style={{ borderColor: "var(--t-accent)" }}>
              {view.summary}
            </blockquote>
          </section>
        ) : null}

        {view.experience.length > 0 ? (
          <section id={id("experience")} aria-labelledby={id("experience-title")} className="t-border border-t py-14">
            <Section id={id("experience-title")} className={sectionTitle}>
              Leadership & experience
            </Section>
            <ol className="mt-8 space-y-8">
              {view.experience.map((item) => (
                <li key={item.id || `${item.role}-${item.company}`} className="grid gap-2 @3xl:grid-cols-[260px_minmax(0,1fr)] @3xl:gap-10">
                  <div>
                    <p className="t-accent font-semibold">{item.company || item.role}</p>
                    {item.period ? <p className="t-muted text-sm">{item.period}</p> : null}
                  </div>
                  <div>
                    {item.company && item.role ? <Item className="t-display text-xl font-semibold">{item.role}</Item> : null}
                    {item.description ? <p className="t-muted mt-2 text-[16px] leading-7 whitespace-pre-line">{item.description}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {view.projects.length > 0 ? (
          <section id={id("work")} aria-labelledby={id("work-title")} className="t-border border-t py-14">
            <Section id={id("work-title")} className={sectionTitle}>
              Selected initiatives
            </Section>
            <div className="mt-8 grid gap-5 @2xl:grid-cols-2">
              {view.projects.map((project) => (
                <article key={project.id || project.name} className="t-surface t-border t-radius flex flex-col border border-t-4 p-6" style={{ borderTopColor: "var(--t-accent)" }}>
                  <Item className="t-display text-xl font-semibold">{project.name}</Item>
                  {project.description ? <p className="t-muted mt-2 text-[15px] leading-7 whitespace-pre-line">{project.description}</p> : null}
                  <ProjectLinks project={project} className="mt-auto pt-5 text-sm font-semibold" linkClassName="t-link" />
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {view.education.length > 0 ? (
          <section aria-labelledby={id("education-title")} className="t-border border-t py-14">
            <Section id={id("education-title")} className={sectionTitle}>
              Education
            </Section>
            <ul className="mt-6 grid gap-5 @2xl:grid-cols-2">
              {view.education.map((item) => (
                <li key={item.id || `${item.degree}-${item.school}`}>
                  <p className="font-semibold">{item.degree || item.school}</p>
                  {item.degree && item.school ? <p className="t-muted">{item.school}</p> : null}
                  {item.period ? <p className="t-muted text-sm">{item.period}</p> : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {contacts.length > 0 ? (
          <section id={id("contact")} aria-labelledby={id("contact-title")} className="t-surface-alt t-radius my-8 p-8 @2xl:p-12">
            <Section id={id("contact-title")} className={sectionTitle}>
              Start a conversation
            </Section>
            <ul className="mt-6 grid gap-3 @2xl:grid-cols-2">
              {contacts.map((contact) => (
                <li key={contact.key}>
                  <a href={contact.href} {...externalProps(contact.external)} className="t-bg t-radius-sm flex min-h-14 min-w-0 flex-col justify-center px-4 py-2 transition-shadow hover:shadow-md">
                    <span className="t-muted text-xs">{contact.label}</span>
                    <span className="truncate font-medium">{contact.display}</span>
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
