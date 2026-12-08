import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Avatar,
  Footer,
  ProjectLinks,
  TagList,
  TemplateRoot,
  contactLinks,
  externalProps,
  headingTags,
  idMaker,
  projectTech,
  type TemplateProps,
} from "./shared";

const icons = { email: Mail, phone: Phone } as const;

/** Resume-style layout with a sidebar: Cloud Console, Ledger, Care Team. */
export function SidebarTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const contacts = contactLinks(view);
  const sectionTitle = "t-display text-xl font-semibold tracking-tight @2xl:text-2xl";
  const sideLabel = "t-accent text-xs font-semibold tracking-[0.12em] uppercase";

  return (
    <TemplateRoot theme={theme} compact={compact} view={view}>
      <div className={cn("@4xl:grid @4xl:grid-cols-[340px_minmax(0,1fr)]", !compact && "@4xl:min-h-dvh")}>
        <aside className="t-surface-alt t-border border-b px-6 py-10 @4xl:border-r @4xl:border-b-0 @4xl:px-8 @4xl:py-14">
          <div className={cn(!compact && "@4xl:sticky @4xl:top-10")}>
            <Avatar view={view} className="t-radius h-24 w-24" initialsClassName="text-3xl" />
            <Title id={id("intro")} className="t-display mt-6 text-3xl leading-tight font-semibold tracking-tight">
              {view.name || "Your name"}
            </Title>
            {view.profession ? <p className="t-accent mt-2 text-sm font-semibold">{view.profession}</p> : null}
            {view.headline ? <p className="t-muted mt-3 text-[15px] leading-7">{view.headline}</p> : null}

            <nav aria-label="Portfolio sections" className="mt-8 grid gap-1 text-sm">
              {view.summary ? (
                <a href={`#${id("profile")}`} className="t-radius-sm px-3 py-2 transition-colors hover:bg-[var(--t-surface)]">
                  Profile
                </a>
              ) : null}
              {view.experience.length > 0 ? (
                <a href={`#${id("experience")}`} className="t-radius-sm px-3 py-2 transition-colors hover:bg-[var(--t-surface)]">
                  Experience
                </a>
              ) : null}
              {view.projects.length > 0 ? (
                <a href={`#${id("work")}`} className="t-radius-sm px-3 py-2 transition-colors hover:bg-[var(--t-surface)]">
                  Projects
                </a>
              ) : null}
            </nav>

            {contacts.length > 0 || view.location ? (
              <div id={id("contact")} className="mt-8">
                <p className={sideLabel}>Contact</p>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {view.location ? (
                    <li className="t-muted flex items-center gap-2.5">
                      <MapPin className="h-4 w-4 shrink-0" aria-hidden /> {view.location}
                    </li>
                  ) : null}
                  {contacts.map((contact) => {
                    const Icon = contact.key === "email" || contact.key === "phone" ? icons[contact.key] : Globe;
                    return (
                      <li key={contact.key}>
                        <a href={contact.href} {...externalProps(contact.external)} className="flex min-w-0 items-center gap-2.5 underline-offset-4 hover:underline">
                          <Icon className="t-accent h-4 w-4 shrink-0" aria-hidden />
                          <span className="sr-only">{contact.label}: </span>
                          <span className="truncate">{contact.display}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}

            {view.skills.length > 0 ? (
              <div className="mt-8">
                <p className={sideLabel}>Skills</p>
                <TagList items={view.skills} label="Skills" className="mt-3" itemClassName="t-chip px-2.5 py-1 text-xs" />
              </div>
            ) : null}

            {view.education.length > 0 ? (
              <div className="mt-8">
                <p className={sideLabel}>Education</p>
                <ul className="mt-3 space-y-3 text-sm">
                  {view.education.map((item) => (
                    <li key={item.id || `${item.degree}-${item.school}`}>
                      <p className="font-semibold">{item.degree || item.school}</p>
                      {item.degree && item.school ? <p className="t-muted">{item.school}</p> : null}
                      {item.period ? <p className="t-muted text-xs">{item.period}</p> : null}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </aside>

        <div className="min-w-0 px-6 py-10 @4xl:px-14 @4xl:py-14">
          <div className="max-w-3xl space-y-14">
            {view.summary ? (
              <section id={id("profile")} aria-labelledby={id("profile-title")}>
                <Section id={id("profile-title")} className={sectionTitle}>
                  Profile
                </Section>
                <p className="mt-4 text-lg leading-8 whitespace-pre-line">{view.summary}</p>
              </section>
            ) : null}

            {view.experience.length > 0 ? (
              <section id={id("experience")} aria-labelledby={id("experience-title")}>
                <Section id={id("experience-title")} className={sectionTitle}>
                  Experience
                </Section>
                <ol className="mt-6 space-y-5">
                  {view.experience.map((item) => (
                    <li key={item.id || `${item.role}-${item.company}`} className="t-surface t-border t-radius border p-5" style={{ borderLeft: "3px solid var(--t-accent)" }}>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <Item className="text-lg font-semibold">{item.role || item.company}</Item>
                        {item.period ? <span className="t-surface-alt t-muted rounded-full px-2.5 py-0.5 text-xs">{item.period}</span> : null}
                      </div>
                      {item.role && item.company ? <p className="t-accent text-sm font-medium">{item.company}</p> : null}
                      {item.description ? <p className="t-muted mt-2 text-[15px] leading-7 whitespace-pre-line">{item.description}</p> : null}
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {view.projects.length > 0 ? (
              <section id={id("work")} aria-labelledby={id("work-title")}>
                <Section id={id("work-title")} className={sectionTitle}>
                  Projects
                </Section>
                <div className="mt-6 grid gap-4 @2xl:grid-cols-2">
                  {view.projects.map((project) => (
                    <article key={project.id || project.name} className="t-surface t-border t-radius flex flex-col border p-5">
                      <Item className="font-semibold">{project.name}</Item>
                      {project.description ? <p className="t-muted mt-2 text-[15px] leading-7 whitespace-pre-line">{project.description}</p> : null}
                      <TagList items={projectTech(project)} label="Tools used" className="mt-3" itemClassName="t-surface-alt rounded-full px-2 py-0.5 text-xs" />
                      <ProjectLinks project={project} className="mt-auto pt-4 text-sm font-semibold" linkClassName="t-link" />
                    </article>
                  ))}
                </div>
              </section>
            ) : null}

            <Footer view={view} className="t-border border-t pt-6" />
          </div>
        </div>
      </div>
    </TemplateRoot>
  );
}
