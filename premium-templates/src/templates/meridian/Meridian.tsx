import { getPremiumTemplate } from "../../catalog";
import { accentStyle, FolioBadge, frameClass, Reveal, SkipLink, TemplateFonts, TextLink } from "../../chrome";
import { buildTemplateView } from "../../content";
import type { Project, TemplateRenderProps } from "../../types";
import s from "./meridian.module.css";

function Name({ name }: { name: string }) {
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2) return name;
  const last = parts.pop();
  return (
    <>
      {parts.join(" ")} <em>{last}</em>
    </>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className={s.links}>
      <TextLink href={project.liveUrl} className={s.inline}>Live</TextLink>
      <TextLink href={project.githubUrl} className={s.inline}>GitHub</TextLink>
    </div>
  );
}

export function MeridianTemplate(props: TemplateRenderProps) {
  const meta = getPremiumTemplate("meridian");
  if (!meta) return null;
  const view = buildTemplateView(meta, props);
  const featured = view.featureProject ? view.projects[0] : undefined;
  const list = featured ? view.projects.slice(1) : view.projects;
  const year = new Date().getFullYear();

  return (
    <div className={`${frameClass} ${s.root}`} data-template="meridian" data-variant={view.variant} style={accentStyle(view.accent)}>
      <TemplateFonts href={meta.fonts.href} />
      <SkipLink />
      <FolioBadge show={view.watermark} />
      <div className={s.wrap}>
        <header className={s.top}>
          <p className={s.issue}>Meridian</p>
          <nav aria-label="Portfolio sections">
            {view.projects.length > 0 && <a href="#work">Work</a>}
            {view.experience.length > 0 && <a href="#experience">Experience</a>}
            {view.showContact && <a href="#contact">Contact</a>}
          </nav>
        </header>
        <main id="intro">
          <Reveal enabled={view.animate} immediate>
            {(view.profession || view.location) && <p className={s.kicker}>{[view.profession, view.location].filter(Boolean).join(" · ")}</p>}
            <h1>
              <Name name={view.name} />
            </h1>
            {view.headline && <p className={s.deck}>{view.headline}</p>}
            <div className={s.intro}>
              {view.summary && <p className={s.summary}>{view.summary}</p>}
              <aside className={s.identity} aria-label="Profile">
                {view.avatar ? <img className={s.avatar} src={view.avatar} alt="" /> : <p className={s.monogram} aria-hidden="true">{view.initials}</p>}
                <dl>
                  {view.location && (
                    <>
                      <dt>Based in</dt>
                      <dd>{view.location}</dd>
                    </>
                  )}
                  {view.emailHref && (
                    <>
                      <dt>Email</dt>
                      <dd>
                        <TextLink className={s.inline} href={view.emailHref}>{view.email}</TextLink>
                      </dd>
                    </>
                  )}
                </dl>
              </aside>
            </div>
          </Reveal>

          {view.projects.length > 0 && (
            <section id="work" className={s.section} aria-labelledby="meridian-work">
              <h2 id="meridian-work" className={s.sectionTitle}>Selected work</h2>
              {featured && (
                <Reveal enabled={view.animate}>
                  <article className={s.feature}>
                    <p className={s.index}>01</p>
                    <div>
                      <h3>{featured.name}</h3>
                      {featured.description && <p className={s.bodyCopy}>{featured.description}</p>}
                      {featured.technologies.filter(Boolean).length > 0 && (
                        <ul className={s.tags}>
                          {featured.technologies.filter(Boolean).map((tech) => <li key={tech}>{tech}</li>)}
                        </ul>
                      )}
                      <ProjectLinks project={featured} />
                    </div>
                  </article>
                </Reveal>
              )}
              {list.length > 0 && (
                <ol className={s.list}>
                  {list.map((project, index) => (
                    <li key={project.id} className={s.row}>
                      <p className={s.index}>{String((featured ? index + 2 : index + 1)).padStart(2, "0")}</p>
                      <div>
                        <h3>{project.name}</h3>
                        {project.description && <p className={s.bodyCopy}>{project.description}</p>}
                        <ProjectLinks project={project} />
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          )}

          {view.experience.length > 0 && (
            <section id="experience" className={s.section} aria-labelledby="meridian-experience">
              <h2 id="meridian-experience" className={s.sectionTitle}>Experience</h2>
              <ol className={s.list}>
                {view.experience.map((item) => (
                  <li key={item.id} className={s.job}>
                    <p className={s.period}>{item.period}</p>
                    <div>
                      <h3>{item.role}</h3>
                      {item.company && <p className={s.company}>{item.company}</p>}
                      {item.description && <p className={s.bodyCopy}>{item.description}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {view.education.length > 0 && (
            <section id="education" className={s.section} aria-labelledby="meridian-education">
              <h2 id="meridian-education" className={s.sectionTitle}>Education</h2>
              <ol className={s.list}>
                {view.education.map((item) => (
                  <li key={item.id} className={s.job}>
                    <p className={s.period}>{item.period}</p>
                    <div>
                      <h3>{item.degree}</h3>
                      <p className={s.company}>{item.school}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {view.skills.length > 0 && (
            <section className={s.section} aria-labelledby="meridian-skills">
              <h2 id="meridian-skills" className={s.sectionTitle}>Skills</h2>
              <ul className={s.skills}>
                {view.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </section>
          )}

          {view.showContact && (
            <section id="contact" className={s.contact} aria-labelledby="meridian-contact">
              <h2 id="meridian-contact" className={s.sectionTitle}>A note is enough.</h2>
              <p>Write with a project, a role, or a question. I read every note.</p>
              {view.emailHref && <TextLink className={s.contactEmail} href={view.emailHref}>{view.email}</TextLink>}
              {view.phoneHref && <p><TextLink href={view.phoneHref}>{view.phone}</TextLink></p>}
              {view.socials.length > 0 && (
                <div className={s.socials}>
                  {view.socials.map((link) => <TextLink key={link.key} href={link.href}>{link.label}</TextLink>)}
                </div>
              )}
            </section>
          )}
        </main>
        <footer className={s.footer}>
          <span>{view.name} · {year}</span>
          <span>{view.watermark ? "Free preview · Made with Folio" : "Meridian"}</span>
        </footer>
      </div>
    </div>
  );
}
