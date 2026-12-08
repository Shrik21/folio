import { getPremiumTemplate } from "../../catalog";
import { accentStyle, FolioBadge, frameClass, Reveal, SkipLink, TemplateFonts, TextLink } from "../../chrome";
import { buildTemplateView, safeHref } from "../../content";
import type { TemplateRenderProps } from "../../types";
import s from "./nocturne.module.css";

export function NocturneTemplate(props: TemplateRenderProps) {
  const meta = getPremiumTemplate("nocturne");
  if (!meta) return null;
  const view = buildTemplateView(meta, props);
  const current = view.experience[0];
  const facts = [
    view.location ? ["Based", view.location] : null,
    view.profession ? ["Focus", view.profession] : null,
    current?.company ? ["Now", current.company] : null,
  ].filter((item): item is [string, string] => Boolean(item));

  return (
    <div className={`${frameClass} ${s.root}`} data-template="nocturne" data-variant={view.variant} style={accentStyle(view.accent)}>
      <TemplateFonts href={meta.fonts.href} />
      <SkipLink />
      <FolioBadge show={view.watermark} />
      <div className={s.wrap}>
        <header className={s.bar}>
          <span>Nocturne</span>
          <nav aria-label="Portfolio sections">
            {view.projects.length > 0 && <a href="#work">Work</a>}
            {view.experience.length > 0 && <a href="#experience">Experience</a>}
            {view.showContact && <a href="#contact">Contact</a>}
          </nav>
        </header>
        <main id="intro">
          <Reveal enabled={view.animate} immediate>
            {view.profession && <p className={s.kicker}>{view.profession}</p>}
            <h1>{view.name}</h1>
            {view.headline && <p className={s.deck}>{view.headline}</p>}
            {view.summary && <p className={s.summary}>{view.summary}</p>}
            {view.emailHref && <p><TextLink href={view.emailHref}>{view.email}</TextLink></p>}
            {view.variant === "premium" && facts.length > 0 && (
              <dl className={s.spec}>
                {facts.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </Reveal>

          {view.projects.length > 0 && (
            <section id="work" className={s.section} aria-labelledby="nocturne-work">
              <h2 id="nocturne-work">Dossier</h2>
              <ol className={s.dossier}>
                {view.projects.map((project, index) => (
                  <li key={project.id} className={s.row}>
                    <p className={s.num}>{String(index + 1).padStart(2, "0")}</p>
                    <div>
                      <h3>{project.name}</h3>
                      {project.description && <p className={s.copy}>{project.description}</p>}
                      {safeHref(project.image) && <img src={safeHref(project.image)} alt="" />}
                      <div className={s.links}>
                        <TextLink href={project.liveUrl}>Live</TextLink>
                        <TextLink href={project.githubUrl}>GitHub</TextLink>
                      </div>
                    </div>
                    <ul className={s.tech}>{project.technologies.filter(Boolean).map((tech) => <li key={tech}>{tech}</li>)}</ul>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {view.experience.length > 0 && (
            <section id="experience" className={s.section} aria-labelledby="nocturne-experience">
              <h2 id="nocturne-experience">Experience</h2>
              <ol className={s.timeline}>
                {view.experience.map((item) => (
                  <li key={item.id} className={s.job}>
                    <p className={s.when}>{item.period}</p>
                    <h3>{item.role}</h3>
                    {item.company && <p className={s.where}>{item.company}</p>}
                    {item.description && <p className={s.copy}>{item.description}</p>}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {view.education.length > 0 && (
            <section className={s.section} aria-labelledby="nocturne-education">
              <h2 id="nocturne-education">Education</h2>
              <ol className={s.timeline}>
                {view.education.map((item) => (
                  <li key={item.id} className={s.job}>
                    <p className={s.when}>{item.period}</p>
                    <h3>{item.degree}</h3>
                    <p className={s.where}>{item.school}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {view.skills.length > 0 && (
            <section className={s.section} aria-labelledby="nocturne-skills">
              <h2 id="nocturne-skills">Skills</h2>
              <ul className={s.skills}>{view.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </section>
          )}

          {view.showContact && (
            <section id="contact" className={s.contact} aria-labelledby="nocturne-contact">
              <div>
                <h2 id="nocturne-contact">Contact</h2>
                <p className={s.copy}>The best note is a specific one.</p>
              </div>
              <div>
                {view.emailHref && <TextLink href={view.emailHref}>{view.email}</TextLink>}
                {view.phoneHref && <TextLink href={view.phoneHref}>{view.phone}</TextLink>}
                {view.socials.map((link) => <TextLink key={link.key} href={link.href}>{link.label}</TextLink>)}
              </div>
            </section>
          )}
        </main>
        <footer className={s.footer}>
          <span>{view.name}</span>
          <span>{view.watermark ? "Free preview · Made with Folio" : "Nocturne"}</span>
        </footer>
      </div>
    </div>
  );
}
