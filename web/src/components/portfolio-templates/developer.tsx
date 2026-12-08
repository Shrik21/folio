import { ArrowUpRight, FolderGit2 } from "lucide-react";
import type { ReactNode } from "react";
import {
  Avatar,
  ProjectLinks,
  SectionNav,
  TemplateRoot,
  avatarUrl,
  contactLinks,
  externalProps,
  firstName,
  headingTags,
  idMaker,
  projectTech,
  validEmail,
  MadeWithFolio,
  type TemplateProps,
} from "./shared";

/** Section heading that reads as a terminal command but announces a plain name. */
function Command({ Tag, id, label, command }: { Tag: "h2" | "h3"; id: string; label: string; command: ReactNode }) {
  return (
    <Tag id={id} className="t-mono text-base font-medium @2xl:text-lg">
      <span className="sr-only">{label}</span>
      <span aria-hidden>
        <span className="t-accent">$ </span>
        {command}
      </span>
    </Tag>
  );
}

/** Terminal layout: Developer Command Center, Secure Shell. */
export function DeveloperTemplate({ view, compact, idPrefix, theme }: TemplateProps) {
  const { Title, Section, Item } = headingTags(compact);
  const id = idMaker(idPrefix);
  const email = validEmail(view.email);
  const contacts = contactLinks(view);
  const github = contacts.find((contact) => contact.key === "github");
  const handle = firstName(view.name).toLowerCase().replace(/[^a-z0-9-]/g, "") || "portfolio";
  const year = new Date().getFullYear();
  const meta = [
    ["role", view.profession],
    ["location", view.location],
    ["email", email],
  ].filter(([, value]) => value);

  return (
    <TemplateRoot theme={theme} compact={compact} view={view}>
      <div className="mx-auto max-w-5xl px-5 @2xl:px-10">
        <header className="t-border t-mono flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b py-5 text-sm">
          <a href={`#${id("intro")}`}>
            <span className="t-accent">~/</span>
            {handle}
          </a>
          <SectionNav
            view={view}
            hasContact={contacts.length > 0}
            id={id}
            className="t-muted flex flex-wrap gap-x-5 gap-y-1"
            linkClassName="transition-colors hover:text-[var(--t-text)]"
            labels={{ work: "work", experience: "log", contact: "contact" }}
          />
        </header>

        <section id={id("intro")} className="py-12 @3xl:py-20">
          <p className="t-accent t-mono text-sm" aria-hidden>
            $ whoami
          </p>
          <div className="mt-4 flex items-center gap-5">
            {avatarUrl(view) ? <Avatar view={view} className="t-radius h-16 w-16 shrink-0 ring-1 ring-[var(--t-accent)] @2xl:h-20 @2xl:w-20" /> : null}
            <Title className="t-display min-w-0 text-[2.5rem] leading-[1.05] font-semibold tracking-tight text-balance @2xl:text-6xl">{view.name || "Your name"}</Title>
          </div>
          {view.headline ? <p className="mt-5 max-w-2xl text-lg leading-relaxed opacity-90 @2xl:text-xl">{view.headline}</p> : null}
          {meta.length > 0 ? (
            <dl className="t-mono mt-6 grid gap-1 text-sm">
              {meta.map(([key, value]) => (
                <div key={key} className="flex gap-3">
                  <dt className="t-muted w-20 shrink-0">{key}:</dt>
                  <dd className="min-w-0 truncate">{value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {view.summary ? (
            <div className="t-border t-surface-alt t-radius mt-8 max-w-3xl overflow-hidden border">
              <div className="t-border t-muted t-mono flex items-center justify-between border-b px-4 py-2 text-xs">
                <span>README.md</span>
                <span className="flex gap-1.5" aria-hidden>
                  <span className="h-2 w-2 rounded-full bg-[var(--t-border)]" />
                  <span className="h-2 w-2 rounded-full bg-[var(--t-border)]" />
                  <span className="h-2 w-2 rounded-full bg-[var(--t-border)]" />
                </span>
              </div>
              <p className="p-5 text-[15px] leading-7 whitespace-pre-line opacity-90">{view.summary}</p>
            </div>
          ) : null}
          {email || github ? (
            <div className="mt-8 flex flex-wrap gap-3">
              {email ? (
                <a href={`mailto:${email}`} className="t-button t-mono">
                  Get in touch
                </a>
              ) : null}
              {github ? (
                <a href={github.href} {...externalProps(true)} className="t-button-ghost t-mono">
                  GitHub <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              ) : null}
            </div>
          ) : null}
        </section>

        {view.projects.length > 0 ? (
          <section id={id("work")} aria-labelledby={id("work-title")} className="t-border border-t py-12 @3xl:py-16">
            <Command Tag={Section} id={id("work-title")} label="Projects" command={`ls ~/projects (${view.projects.length})`} />
            <div className="mt-6 grid gap-4 @2xl:grid-cols-2">
              {view.projects.map((project) => {
                const tech = projectTech(project);
                return (
                  <article key={project.id || project.name} className="t-border t-surface t-radius flex flex-col border p-5 transition-colors hover:border-[var(--t-accent)]">
                    <Item className="t-mono flex items-center gap-2 text-[15px] font-semibold">
                      <FolderGit2 className="t-accent h-4 w-4 shrink-0" aria-hidden />
                      {project.name}
                    </Item>
                    {project.description ? <p className="t-muted mt-3 text-[15px] leading-7 whitespace-pre-line">{project.description}</p> : null}
                    {tech.length > 0 ? (
                      <ul className="t-mono mt-4 flex flex-wrap gap-2 text-xs" aria-label="Tools used">
                        {tech.map((item) => (
                          <li key={item} className="t-accent rounded border px-2 py-0.5" style={{ borderColor: "color-mix(in oklab, var(--t-accent) 30%, transparent)" }}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <ProjectLinks project={project} lowercase className="t-mono mt-auto pt-5 text-sm" linkClassName="transition-colors hover:text-[var(--t-accent-text)]" />
                  </article>
                );
              })}
            </div>
          </section>
        ) : null}

        {view.experience.length > 0 ? (
          <section id={id("experience")} aria-labelledby={id("experience-title")} className="t-border border-t py-12 @3xl:py-16">
            <Command Tag={Section} id={id("experience-title")} label="Experience" command="git log --career" />
            <ol className="mt-6 space-y-6">
              {view.experience.map((item) => (
                <li key={item.id || `${item.role}-${item.company}`} className="grid gap-x-6 gap-y-1 @2xl:grid-cols-[150px_minmax(0,1fr)]">
                  <p className="t-highlight t-mono text-sm">{item.period || "—"}</p>
                  <div className="t-border min-w-0 border-l pl-4">
                    <p className="font-semibold">
                      {item.role || item.company}
                      {item.role && item.company ? <span className="t-muted font-normal"> @ {item.company}</span> : null}
                    </p>
                    {item.description ? <p className="t-muted mt-1 text-[15px] leading-7 whitespace-pre-line">{item.description}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {view.education.length > 0 || view.skills.length > 0 ? (
          <div className="t-border grid gap-12 border-t py-12 @3xl:grid-cols-2 @3xl:py-16">
            {view.skills.length > 0 ? (
              <section aria-labelledby={id("skills-title")}>
                <Command Tag={Section} id={id("skills-title")} label="Skills" command="ls skills/" />
                <ul className="t-mono mt-6 grid grid-cols-2 gap-2 text-sm @xl:grid-cols-3">
                  {view.skills.map((skill) => (
                    <li key={skill} className="t-border t-surface-alt t-radius-sm truncate border px-3 py-2">
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            {view.education.length > 0 ? (
              <section aria-labelledby={id("education-title")}>
                <Command Tag={Section} id={id("education-title")} label="Education" command="cat education.txt" />
                <ul className="mt-6 space-y-4">
                  {view.education.map((item) => (
                    <li key={item.id || `${item.degree}-${item.school}`} className="t-border border-l pl-4">
                      <p className="font-semibold">{item.degree || item.school}</p>
                      {item.degree && item.school ? <p className="t-muted text-[15px]">{item.school}</p> : null}
                      {item.period ? <p className="t-highlight t-mono mt-0.5 text-xs">{item.period}</p> : null}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        ) : null}

        {contacts.length > 0 ? (
          <section id={id("contact")} aria-labelledby={id("contact-title")} className="t-border border-t py-12 @3xl:py-16">
            <Command Tag={Section} id={id("contact-title")} label="Contact" command="contact --now" />
            <ul className="t-mono mt-6 space-y-2 text-sm">
              {contacts.map((contact) => (
                <li key={contact.key}>
                  <a href={contact.href} {...externalProps(contact.external)} className="t-radius-sm group flex min-h-10 items-center gap-3 px-2 transition-colors hover:bg-[var(--t-surface-alt)]">
                    <span className="t-muted w-20 shrink-0">{contact.label.toLowerCase()}</span>
                    <span aria-hidden className="t-accent">
                      →
                    </span>
                    <span className="min-w-0 truncate">{contact.display}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <footer className="t-border t-muted t-mono flex flex-wrap items-center justify-between gap-3 border-t py-6 text-xs">
          <span>
            © {year} {view.name || "Portfolio"}
          </span>
          <span>
            <span aria-hidden>{"// "}</span>
            <MadeWithFolio className="transition-colors hover:text-[var(--t-accent-text)]" />
          </span>
        </footer>
      </div>
    </TemplateRoot>
  );
}
