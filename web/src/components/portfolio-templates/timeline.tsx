import { BookOpen, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";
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

/** Centred career-story layout: Educator, Impact. */
export function TimelineTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const email = validEmail(view.email);
  const contacts = contactLinks(view);
  const sectionTitle = "t-display text-center text-2xl font-semibold tracking-tight @2xl:text-3xl";
  const journey = [
    ...view.experience.map((item) => ({ key: `e-${item.id || item.role}`, kind: "work" as const, title: item.role || item.company, place: item.role ? item.company : "", period: item.period, body: item.description })),
    ...view.education.map((item) => ({ key: `d-${item.id || item.degree}`, kind: "study" as const, title: item.degree || item.school, place: item.degree ? item.school : "", period: item.period, body: "" })),
  ];

  return (
    <TemplateRoot theme={theme} compact={compact} view={view}>
      <div className="mx-auto max-w-5xl px-5 @2xl:px-10">
        <section id={id("intro")} className="flex flex-col items-center pt-14 pb-10 text-center @3xl:pt-20">
          <div className="rounded-full p-1.5" style={{ background: "conic-gradient(from 180deg, var(--t-accent), var(--t-highlight), var(--t-accent))" }}>
            <Avatar view={view} className="h-28 w-28 rounded-full border-4 border-[var(--t-bg)]" initialsClassName="text-3xl" />
          </div>
          {view.profession || view.location ? <p className="t-accent mt-6 text-sm font-semibold">{[view.profession, view.location].filter(Boolean).join(" · ")}</p> : null}
          <Title className="t-display mt-2 text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-balance @2xl:text-6xl">{view.name || "Your name"}</Title>
          {view.headline ? <p className="t-muted mt-4 max-w-2xl text-lg leading-8">{view.headline}</p> : null}
          <SectionNav
            view={view}
            hasContact={contacts.length > 0}
            id={id}
            className="mt-7 flex flex-wrap justify-center gap-2 text-sm"
            linkClassName="t-chip px-4 py-2 transition-colors hover:border-[var(--t-accent)]"
          />
        </section>

        {view.summary ? (
          <section aria-labelledby={id("about-title")} className="t-surface t-radius mx-auto max-w-3xl p-7 text-center @2xl:p-10">
            <Section id={id("about-title")} className="t-accent text-sm font-semibold">
              About me
            </Section>
            <p className="mt-3 text-lg leading-8 whitespace-pre-line">{view.summary}</p>
          </section>
        ) : null}

        {journey.length > 0 ? (
          <section id={view.experience.length > 0 ? id("experience") : undefined} aria-labelledby={id("journey-title")} className="py-16">
            <Section id={id("journey-title")} className={sectionTitle}>
              My journey
            </Section>
            <ol className="relative mt-10 space-y-8">
              <span aria-hidden className="absolute top-0 bottom-0 left-5 w-0.5 @3xl:left-1/2 @3xl:-translate-x-1/2" style={{ background: "color-mix(in oklab, var(--t-accent) 30%, transparent)" }} />
              {journey.map((entry, index) => {
                const Icon = entry.kind === "work" ? Briefcase : BookOpen;
                const right = index % 2 === 1;
                return (
                  <li key={entry.key} className="relative pl-14 @3xl:grid @3xl:grid-cols-2 @3xl:gap-14 @3xl:pl-0">
                    <span aria-hidden className="t-fill absolute top-4 left-0 grid h-10 w-10 place-items-center rounded-full @3xl:left-1/2 @3xl:-translate-x-1/2">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className={cn("t-surface t-border t-radius border p-5", right ? "@3xl:col-start-2" : "@3xl:text-right")}>
                      {entry.period ? <p className="t-accent text-xs font-semibold">{entry.period}</p> : null}
                      <Item className="t-display mt-1 text-lg font-semibold">{entry.title}</Item>
                      {entry.place ? <p className="t-muted text-sm">{entry.place}</p> : null}
                      {entry.body ? <p className="t-muted mt-2 text-[15px] leading-7 whitespace-pre-line">{entry.body}</p> : null}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        ) : null}

        {view.projects.length > 0 ? (
          <section id={id("work")} aria-labelledby={id("work-title")} className="t-border border-t py-16">
            <Section id={id("work-title")} className={sectionTitle}>
              Things I&apos;ve made
            </Section>
            <div className="mt-8 grid gap-4 @2xl:grid-cols-2">
              {view.projects.map((project) => (
                <article key={project.id || project.name} className="t-surface t-border t-radius flex flex-col border p-6">
                  <span aria-hidden className="block h-1.5 w-12 rounded-full" style={{ background: "linear-gradient(90deg, var(--t-accent), var(--t-highlight))" }} />
                  <Item className="t-display mt-4 text-xl font-semibold">{project.name}</Item>
                  {project.description ? <p className="t-muted mt-2 text-[15px] leading-7 whitespace-pre-line">{project.description}</p> : null}
                  <TagList items={projectTech(project)} label="Tools used" className="mt-4" itemClassName="t-surface-alt rounded-full px-2.5 py-0.5 text-xs" />
                  <ProjectLinks project={project} className="mt-auto pt-5 text-sm font-semibold" linkClassName="t-link" />
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {view.skills.length > 0 ? (
          <section aria-labelledby={id("skills-title")} className="t-border border-t py-14">
            <Section id={id("skills-title")} className={sectionTitle}>
              What I bring
            </Section>
            <TagList items={view.skills} label="Skills" className="mx-auto mt-6 max-w-3xl justify-center gap-2" itemClassName="t-chip px-4 py-2 text-sm" />
          </section>
        ) : null}

        {contacts.length > 0 ? (
          <section id={id("contact")} aria-labelledby={id("contact-title")} className="t-surface-alt t-radius mb-10 p-8 text-center @2xl:p-12">
            <Section id={id("contact-title")} className="t-display text-3xl font-semibold tracking-tight">
              Let&apos;s work together
            </Section>
            {email ? (
              <a href={`mailto:${email}`} className="t-button mt-6">
                Email {view.name.split(" ")[0] || "me"}
              </a>
            ) : null}
            <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
              {contacts
                .filter((contact) => contact.key !== "email")
                .map((contact) => (
                  <li key={contact.key}>
                    <a href={contact.href} {...externalProps(contact.external)} className="t-link underline">
                      {contact.label}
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
