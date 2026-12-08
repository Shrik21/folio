import { Mail } from "lucide-react";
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

const tile = "t-surface t-radius p-6 @2xl:p-8";
const label = "t-accent text-xs font-semibold tracking-wide";

/** Bento layout: Bento Professional, Freelance Studio. */
export function BentoTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const email = validEmail(view.email);
  const contacts = contactLinks(view);
  const otherContacts = contacts.filter((contact) => contact.key !== "email");
  const eyebrow = [view.profession, view.location].filter(Boolean).join(" · ");

  return (
    <TemplateRoot theme={theme} compact={compact} view={view}>
      <div className="mx-auto max-w-6xl px-4 py-5 @2xl:px-8 @2xl:py-8">
        <header className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <a href={`#${id("intro")}`} className="t-display text-lg font-semibold tracking-tight">
            {view.name || "Portfolio"}
          </a>
          <SectionNav
            view={view}
            hasContact={contacts.length > 0}
            id={id}
            className="flex flex-wrap gap-2 text-sm"
            linkClassName="t-surface rounded-full px-3.5 py-1.5 transition-colors hover:bg-[var(--t-ink)] hover:text-[var(--t-on-ink)]"
          />
        </header>

        <div className="grid grid-flow-row-dense grid-cols-1 gap-3 @xl:grid-cols-2 @2xl:gap-4 @4xl:grid-cols-4">
          <section id={id("intro")} className={cn(tile, "flex flex-col justify-end @xl:col-span-2 @4xl:col-span-3 @4xl:min-h-72")}>
            {eyebrow ? <p className="t-accent text-sm font-semibold">{eyebrow}</p> : null}
            <Title className="t-display mt-3 text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance @2xl:text-6xl">{view.name || "Your name"}</Title>
            {view.headline ? <p className="t-muted mt-4 max-w-2xl text-lg leading-relaxed">{view.headline}</p> : null}
          </section>

          <div className="t-radius relative min-h-56 overflow-hidden @xl:min-h-0 @4xl:col-span-1" style={{ background: "var(--t-accent)" }}>
            <Avatar view={view} className="absolute inset-0 h-full w-full" initialsClassName="text-7xl" />
          </div>

          {view.summary ? (
            <section aria-labelledby={id("about-title")} className={cn(tile, "@xl:col-span-2")}>
              <Section id={id("about-title")} className={label}>
                About
              </Section>
              <p className="mt-3 text-[17px] leading-8 whitespace-pre-line">{view.summary}</p>
            </section>
          ) : null}

          {contacts.length > 0 ? (
            <section id={id("contact")} aria-labelledby={id("contact-title")} className="t-ink t-radius flex flex-col justify-between gap-6 p-6 @2xl:p-8 @xl:col-span-2">
              <div>
                <Section id={id("contact-title")} className="t-display text-3xl font-semibold tracking-tight">
                  Say hello
                </Section>
                {otherContacts.length > 0 ? (
                  <ul className="mt-4 space-y-1.5">
                    {otherContacts.map((contact) => (
                      <li key={contact.key}>
                        <a href={contact.href} {...externalProps(contact.external)} className="inline-flex items-center gap-1.5 text-[15px] underline-offset-4 opacity-90 hover:underline hover:opacity-100">
                          <span className="opacity-75">{contact.label}:</span> {contact.display}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              {email ? (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex min-h-12 w-fit max-w-full items-center gap-2 rounded-full px-5 text-sm font-semibold transition-transform hover:-translate-y-px"
                  style={{ background: "var(--t-on-ink)", color: "var(--t-ink)" }}
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden />
                  <span className="truncate">{email}</span>
                </a>
              ) : null}
            </section>
          ) : null}

          {view.projects.length > 0 ? <Section className="sr-only">Selected work</Section> : null}
          {view.projects.map((project, index) => {
            const featured = index === 0;
            return (
              <article
                key={project.id || project.name}
                id={featured ? id("work") : undefined}
                className={cn("t-radius flex flex-col p-6 @2xl:p-8 @xl:col-span-2", featured ? "t-fill-strong" : "t-surface")}
              >
                <p className={cn("text-xs font-semibold tracking-wide", featured ? undefined : "t-accent")}>Project {String(index + 1).padStart(2, "0")}</p>
                <Item className="t-display mt-2 text-2xl font-semibold tracking-tight">{project.name}</Item>
                {project.description ? <p className={cn("mt-2 text-[15px] leading-7 whitespace-pre-line", featured ? undefined : "t-muted")}>{project.description}</p> : null}
                <TagList
                  items={projectTech(project)}
                  label="Tools used"
                  className="mt-4"
                  itemClassName={cn("rounded-full px-2.5 py-1 text-xs", featured ? "bg-white/20" : "t-surface-alt")}
                />
                <ProjectLinks project={project} className="mt-auto pt-5 text-sm font-semibold" linkClassName="underline-offset-4 hover:underline" />
              </article>
            );
          })}

          {view.experience.length > 0 ? (
            <section id={id("experience")} aria-labelledby={id("experience-title")} className={cn(tile, "@xl:col-span-2")}>
              <Section id={id("experience-title")} className={label}>
                Experience
              </Section>
              <ol className="mt-4 divide-y divide-[var(--t-border)]">
                {view.experience.map((item) => (
                  <li key={item.id || `${item.role}-${item.company}`} className="py-4 first:pt-1 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="font-semibold">
                        {item.role || item.company}
                        {item.role && item.company ? <span className="t-muted font-normal"> · {item.company}</span> : null}
                      </p>
                      {item.period ? <p className="t-muted text-sm">{item.period}</p> : null}
                    </div>
                    {item.description ? <p className="t-muted mt-1.5 text-[15px] leading-7 whitespace-pre-line">{item.description}</p> : null}
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {view.skills.length > 0 ? (
            <section aria-labelledby={id("skills-title")} className={cn(tile, "@xl:col-span-2 @4xl:col-span-1")}>
              <Section id={id("skills-title")} className={label}>
                Skills
              </Section>
              <TagList items={view.skills} label="Skills" className="mt-4 gap-2" itemClassName="t-surface-alt rounded-full px-3 py-1.5 text-sm" />
            </section>
          ) : null}

          {view.education.length > 0 ? (
            <section aria-labelledby={id("education-title")} className={cn(tile, "@xl:col-span-2 @4xl:col-span-1")}>
              <Section id={id("education-title")} className={label}>
                Education
              </Section>
              <ul className="mt-4 space-y-4">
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
        </div>

        <Footer view={view} className="mt-6 px-2" />
      </div>
    </TemplateRoot>
  );
}
