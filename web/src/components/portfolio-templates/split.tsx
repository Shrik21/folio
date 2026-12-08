import { Mail, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import {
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

/** Split-screen layout with a colour panel: Frontend Studio, Growth. */
export function SplitTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const email = validEmail(view.email);
  const contacts = contactLinks(view);
  const others = contacts.filter((contact) => contact.key !== "email");
  const sectionTitle = "t-display text-2xl font-semibold tracking-tight @2xl:text-3xl";

  return (
    <TemplateRoot theme={theme} compact={compact} view={view}>
      <div className="@4xl:grid @4xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <aside
          id={id("intro")}
          className={cn("t-fill flex flex-col justify-between gap-12 px-6 py-8 @2xl:px-12 @2xl:py-12", !compact && "@4xl:sticky @4xl:top-0 @4xl:h-dvh")}
        >
          <SectionNav
            view={view}
            hasContact={contacts.length > 0}
            id={id}
            className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium"
            linkClassName="underline-offset-4 hover:underline"
          />
          <div>
            {view.profession ? <p className="text-sm font-semibold tracking-wide">{view.profession}</p> : null}
            <Title className="t-display mt-3 text-[2.8rem] leading-[0.98] font-semibold tracking-[-0.035em] text-balance @2xl:text-7xl">{view.name || "Your name"}</Title>
            {view.headline ? <p className="mt-5 max-w-md text-lg leading-relaxed">{view.headline}</p> : null}
          </div>
          <div className="space-y-4">
            {email ? (
              <a
                href={`mailto:${email}`}
                className="inline-flex min-h-12 max-w-full items-center gap-2 px-5 text-sm font-semibold transition-transform hover:-translate-y-px"
                style={{ background: "var(--t-on-accent)", color: "var(--t-accent)", borderRadius: "calc(var(--t-radius) * 0.75)" }}
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden />
                <span className="truncate">{email}</span>
              </a>
            ) : null}
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {view.location ? (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" aria-hidden /> {view.location}
                </span>
              ) : null}
              {others.map((contact) => (
                <a key={contact.key} href={contact.href} {...externalProps(contact.external)} className="underline underline-offset-4">
                  {contact.label}
                </a>
              ))}
            </div>
          </div>
        </aside>

        <div className="min-w-0 space-y-14 px-6 py-12 @2xl:px-12 @4xl:py-16">
          {view.summary ? (
            <section aria-labelledby={id("about-title")}>
              <Section id={id("about-title")} className={sectionTitle}>
                About
              </Section>
              <p className="mt-4 text-lg leading-8 whitespace-pre-line @2xl:text-xl @2xl:leading-9">{view.summary}</p>
            </section>
          ) : null}

          {view.projects.length > 0 ? (
            <section id={id("work")} aria-labelledby={id("work-title")}>
              <Section id={id("work-title")} className={sectionTitle}>
                Selected work
              </Section>
              <div className="mt-6 grid gap-4 @2xl:grid-cols-2">
                {view.projects.map((project, index) => (
                  <article key={project.id || project.name} className="t-surface t-border t-radius flex flex-col border p-6 transition-transform hover:-translate-y-0.5">
                    <p className="t-accent text-xs font-semibold" aria-hidden>
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <Item className="t-display mt-2 text-xl font-semibold">{project.name}</Item>
                    {project.description ? <p className="t-muted mt-2 text-[15px] leading-7 whitespace-pre-line">{project.description}</p> : null}
                    <TagList items={projectTech(project)} label="Tools used" className="mt-4" itemClassName="t-chip px-2.5 py-0.5 text-xs" />
                    <ProjectLinks project={project} className="mt-auto pt-5 text-sm font-semibold" linkClassName="t-link" />
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {view.experience.length > 0 ? (
            <section id={id("experience")} aria-labelledby={id("experience-title")}>
              <Section id={id("experience-title")} className={sectionTitle}>
                Experience
              </Section>
              <ol className="mt-6 space-y-6">
                {view.experience.map((item) => (
                  <li key={item.id || `${item.role}-${item.company}`} className="t-border grid gap-1 border-b pb-6 last:border-b-0 @2xl:grid-cols-[140px_minmax(0,1fr)] @2xl:gap-6">
                    <p className="t-accent text-sm font-semibold">{item.period}</p>
                    <div>
                      <Item className="font-semibold">
                        {item.role || item.company}
                        {item.role && item.company ? <span className="t-muted font-normal"> at {item.company}</span> : null}
                      </Item>
                      {item.description ? <p className="t-muted mt-1 text-[15px] leading-7 whitespace-pre-line">{item.description}</p> : null}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {view.skills.length > 0 || view.education.length > 0 ? (
            <div className="grid gap-10 @2xl:grid-cols-2">
              {view.skills.length > 0 ? (
                <section aria-labelledby={id("skills-title")}>
                  <Section id={id("skills-title")} className={sectionTitle}>
                    Skills
                  </Section>
                  <TagList items={view.skills} label="Skills" className="mt-4 gap-2" itemClassName="t-surface-alt rounded-full px-3 py-1.5 text-sm" />
                </section>
              ) : null}
              {view.education.length > 0 ? (
                <section aria-labelledby={id("education-title")}>
                  <Section id={id("education-title")} className={sectionTitle}>
                    Education
                  </Section>
                  <ul className="mt-4 space-y-3">
                    {view.education.map((item) => (
                      <li key={item.id || `${item.degree}-${item.school}`}>
                        <p className="font-semibold">{item.degree || item.school}</p>
                        {item.degree && item.school ? <p className="t-muted text-[15px]">{item.school}</p> : null}
                        {item.period ? <p className="t-muted text-sm">{item.period}</p> : null}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>
          ) : null}

          {contacts.length > 0 ? (
            <section id={id("contact")} aria-labelledby={id("contact-title")} className="t-surface-alt t-radius p-7 @2xl:p-9">
              <Section id={id("contact-title")} className={sectionTitle}>
                Get in touch
              </Section>
              <ul className="mt-5 grid gap-2 @xl:grid-cols-2">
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

          <Footer view={view} className="t-border border-t pt-6" />
        </div>
      </div>
    </TemplateRoot>
  );
}
