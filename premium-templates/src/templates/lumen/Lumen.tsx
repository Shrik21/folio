import type { ReactNode } from "react";
import { getPremiumTemplate } from "../../catalog";
import { accentStyle, FolioBadge, frameClass, Reveal, SkipLink, TemplateFonts, TextLink } from "../../chrome";
import { buildTemplateView, safeHref } from "../../content";
import type { TemplateRenderProps } from "../../types";
import s from "./lumen.module.css";

function Tile({ className, children, animate }: { className?: string; children: ReactNode; animate: boolean }) {
  return (
    <Reveal enabled={animate} className={[s.tile, className].filter(Boolean).join(" ")}>
      {children}
    </Reveal>
  );
}

export function LumenTemplate(props: TemplateRenderProps) {
  const meta = getPremiumTemplate("lumen");
  if (!meta) return null;
  const view = buildTemplateView(meta, props);

  return (
    <div className={`${frameClass} ${s.root}`} data-template="lumen" data-variant={view.variant} style={accentStyle(view.accent)}>
      <TemplateFonts href={meta.fonts.href} />
      <SkipLink />
      <FolioBadge show={view.watermark} />
      <div className={s.wrap}>
        <nav className={s.nav} aria-label="Portfolio sections">
          <a href="#intro">Intro</a>
          {view.projects.length > 0 && <a href="#work">Work</a>}
          {view.experience.length > 0 && <a href="#experience">Experience</a>}
          {view.showContact && <a href="#contact">Contact</a>}
        </nav>
        <main id="intro" className={s.grid}>
          <Tile animate={view.animate} className={s.name}>
            <p className={s.kicker}>{view.profession || "Portfolio"}</p>
            <h1>{view.name}</h1>
            {view.headline && <p className={s.deck}>{view.headline}</p>}
            {view.location && <p>{view.location}</p>}
            {view.emailHref && <p><TextLink className={s.mail} href={view.emailHref}>{view.email}</TextLink></p>}
          </Tile>
          <Tile animate={view.animate} className={s.mark}>
            {view.avatar ? <img src={view.avatar} alt="" /> : <span aria-hidden="true">{view.initials}</span>}
          </Tile>
          {view.summary && (
            <Tile animate={view.animate} className={s.summary}>
              <h2>About</h2>
              <p>{view.summary}</p>
            </Tile>
          )}
          {view.projects.map((project, index) => {
            const image = safeHref(project.image);
            return (
              <Tile key={project.id} animate={view.animate} className={index === 0 && view.variant === "premium" ? s.wide : undefined}>
                <article id={index === 0 ? "work" : undefined}>
                  <p className={s.kicker}>{String(index + 1).padStart(2, "0")}</p>
                  {image && <img src={image} alt="" />}
                  <h3>{project.name}</h3>
                  {project.description && <p>{project.description}</p>}
                  {project.technologies.filter(Boolean).length > 0 && (
                    <ul className={s.tags}>{project.technologies.filter(Boolean).map((tech) => <li key={tech}>{tech}</li>)}</ul>
                  )}
                  <div className={s.links}>
                    <TextLink href={project.liveUrl}>Open</TextLink>
                    <TextLink href={project.githubUrl}>GitHub</TextLink>
                  </div>
                </article>
              </Tile>
            );
          })}
          {view.skills.length > 0 && (
            <Tile animate={view.animate}>
              <h2>Skills</h2>
              <ul className={s.skills}>{view.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </Tile>
          )}
          {view.experience.length > 0 && (
            <Tile animate={view.animate} className={s.wide}>
              <section id="experience" aria-labelledby="lumen-experience">
                <h2 id="lumen-experience">Experience</h2>
                {view.experience.map((item) => (
                  <article key={item.id} className={s.job}>
                    <h3>{item.role}</h3>
                    <p className={s.where}>{[item.company, item.period].filter(Boolean).join(" · ")}</p>
                    {item.description && <p>{item.description}</p>}
                  </article>
                ))}
              </section>
            </Tile>
          )}
          {view.education.length > 0 && (
            <Tile animate={view.animate}>
              <h2>Education</h2>
              {view.education.map((item) => (
                <article key={item.id} className={s.job}>
                  <h3>{item.degree}</h3>
                  <p className={s.where}>{item.school}</p>
                  {item.period && <p>{item.period}</p>}
                </article>
              ))}
            </Tile>
          )}
          {view.showContact && (
            <Tile animate={view.animate} className={s.span}>
              <section id="contact" aria-labelledby="lumen-contact">
                <h2 id="lumen-contact">Contact</h2>
                {view.phoneHref && <p><TextLink className={s.mail} href={view.phoneHref}>{view.phone}</TextLink></p>}
                <div className={s.links}>
                  {view.socials.map((link) => <TextLink key={link.key} href={link.href}>{link.label}</TextLink>)}
                </div>
              </section>
            </Tile>
          )}
        </main>
        <footer className={s.footer}>
          <span>{view.name}</span>
          <span>{view.watermark ? "Free preview · Made with Folio" : "Lumen"}</span>
        </footer>
      </div>
    </div>
  );
}
