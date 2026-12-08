import { getPremiumTemplate } from "../../catalog";
import { accentStyle, FolioBadge, frameClass, Reveal, SkipLink, TemplateFonts, TextLink } from "../../chrome";
import { buildTemplateView } from "../../content";
import type { TemplateRenderProps } from "../../types";
import s from "./vanguard.module.css";

export function VanguardTemplate(props: TemplateRenderProps) {
  const meta = getPremiumTemplate("vanguard");
  if (!meta) return null;
  const view = buildTemplateView(meta, props);
  const year = new Date().getFullYear();

  return (
    <div className={`${frameClass} ${s.root}`} data-template="vanguard" data-variant={view.variant} style={accentStyle(view.accent)}>
      <TemplateFonts href={meta.fonts.href} />
      <SkipLink />
      <FolioBadge show={view.watermark} />
      {view.variant === "premium" && (
        <header className={s.band}>
          <div className={s.bandInner}>
            <span>Vanguard</span>
            <nav aria-label="Portfolio sections">
              {view.experience.length > 0 && <a href="#experience">Experience</a>}
              {view.projects.length > 0 && <a href="#work">Work</a>}
              {view.showContact && <a href="#contact">Contact</a>}
            </nav>
          </div>
        </header>
      )}
      <div className={s.wrap}>
        <main id="intro">
          <Reveal enabled={view.animate} immediate className={s.hero}>
            <p className={s.kicker}>{view.profession || "Portfolio"}</p>
            <h1>{view.name}</h1>
            <div className={s.rule} aria-hidden="true" />
            {view.headline && <p className={s.deck}>{view.headline}</p>}
            {view.summary && <p className={s.summary}>{view.summary}</p>}
            {view.location && <p className={s.when}>{view.location}</p>}
            {view.emailHref && <TextLink className={s.mail} href={view.emailHref}>{view.email}</TextLink>}
          </Reveal>

          {view.experience.length > 0 && (
            <section id="experience" className={s.section} aria-labelledby="vanguard-experience">
              <h2 id="vanguard-experience">Experience</h2>
              <ol className={s.jobs}>
                {view.experience.map((item) => (
                  <li key={item.id} className={s.job}>
                    <h3>{item.role}</h3>
                    {item.company && <p className={s.where}>{item.company}</p>}
                    {item.period && <p className={s.when}>{item.period}</p>}
                    {item.description && <p className={s.copy}>{item.description}</p>}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {view.projects.length > 0 && (
            <section id="work" className={s.section} aria-labelledby="vanguard-work">
              <h2 id="vanguard-work">Selected work</h2>
              <div className={s.grid}>
                {view.projects.map((project, index) => (
                  <article key={project.id} className={s.card}>
                    <p className={s.num}>{String(index + 1).padStart(2, "0")}</p>
                    <h3>{project.name}</h3>
                    {project.description && <p className={s.copy}>{project.description}</p>}
                    <div className={s.links}>
                      <TextLink href={project.liveUrl}>Read</TextLink>
                      <TextLink href={project.githubUrl}>Source</TextLink>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {view.education.length > 0 && (
            <section className={s.section} aria-labelledby="vanguard-education">
              <h2 id="vanguard-education">Education</h2>
              <ol className={s.schools}>
                {view.education.map((item) => (
                  <li key={item.id} className={s.job}>
                    <h3>{item.degree}</h3>
                    <p className={s.where}>{item.school}</p>
                    {item.period && <p className={s.when}>{item.period}</p>}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {view.skills.length > 0 && (
            <section className={s.section} aria-labelledby="vanguard-skills">
              <h2 id="vanguard-skills">Capabilities</h2>
              <ul className={s.skills}>{view.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </section>
          )}

          {view.showContact && (
            <section id="contact" className={s.contact} aria-labelledby="vanguard-contact">
              <h2 id="vanguard-contact">Correspondence</h2>
              {view.emailHref && <TextLink href={view.emailHref}>{view.email}</TextLink>}
              {view.phoneHref && <TextLink href={view.phoneHref}>{view.phone}</TextLink>}
              {view.socials.map((link) => <TextLink key={link.key} href={link.href}>{link.label}</TextLink>)}
            </section>
          )}
        </main>
        <footer className={s.footer}>
          <span>{view.name} · {year}</span>
          <span>{view.watermark ? "Free preview · Made with Folio" : "Vanguard"}</span>
        </footer>
      </div>
    </div>
  );
}
