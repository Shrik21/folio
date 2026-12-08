import { getPremiumTemplate } from "../../catalog";
import { accentStyle, FolioBadge, frameClass, Reveal, SkipLink, TemplateFonts, TextLink } from "../../chrome";
import { buildTemplateView, safeHref } from "../../content";
import type { TemplateRenderProps } from "../../types";
import s from "./atelier.module.css";

export function AtelierTemplate(props: TemplateRenderProps) {
  const meta = getPremiumTemplate("atelier");
  if (!meta) return null;
  const view = buildTemplateView(meta, props);

  return (
    <div className={`${frameClass} ${s.root}`} data-template="atelier" data-variant={view.variant} style={accentStyle(view.accent)}>
      <TemplateFonts href={meta.fonts.href} />
      <SkipLink />
      <FolioBadge show={view.watermark} />
      <div className={s.shell}>
        <aside className={s.rail}>
          <div className={s.railSticky}>
            <p className={s.mark}>Atelier</p>
            <h1>{view.name}</h1>
            {view.headline && <p className={s.headline}>{view.headline}</p>}
            {view.location && <p className={s.meta}>{view.location}</p>}
            <nav aria-label="Portfolio sections">
              {view.projects.length > 0 && <a href="#work">Work</a>}
              {view.experience.length > 0 && <a href="#experience">Experience</a>}
              {view.skills.length > 0 && <a href="#skills">Skills</a>}
              {view.showContact && <a href="#contact">Contact</a>}
            </nav>
            <div className={s.railFoot}>
              {view.profession && <p>{view.profession}</p>}
              {view.emailHref && <TextLink href={view.emailHref}>{view.email}</TextLink>}
              {view.watermark && <p>Free preview</p>}
            </div>
          </div>
        </aside>
        <div className={s.canvas}>
          <main id="intro">
            <Reveal enabled={view.animate} immediate>
              {view.summary && <p className={s.lead}>{view.summary}</p>}
            </Reveal>
            {view.projects.length > 0 && (
              <section id="work" className={s.section} aria-labelledby="atelier-work">
                <h2 id="atelier-work">Selected work</h2>
                <div className={view.variant === "free" ? `${s.mosaic} ${s.stack}` : s.mosaic}>
                  {view.projects.map((project, index) => {
                    const image = safeHref(project.image);
                    return (
                      <Reveal key={project.id} enabled={view.animate} className={s.plate}>
                        <article>
                          {image && <img className={s.cover} src={image} alt="" />}
                          <p className={s.num}>{String(index + 1).padStart(2, "0")}</p>
                          <h3>{project.name}</h3>
                          {project.description && <p>{project.description}</p>}
                          {project.technologies.filter(Boolean).length > 0 && (
                            <ul className={s.tags}>{project.technologies.filter(Boolean).map((tech) => <li key={tech}>{tech}</li>)}</ul>
                          )}
                          <div className={s.links}>
                            <TextLink href={project.liveUrl}>View</TextLink>
                            <TextLink href={project.githubUrl}>Source</TextLink>
                          </div>
                        </article>
                      </Reveal>
                    );
                  })}
                </div>
              </section>
            )}
            {view.experience.length > 0 && (
              <section id="experience" className={s.section} aria-labelledby="atelier-experience">
                <h2 id="atelier-experience">Experience</h2>
                <ol>
                  {view.experience.map((item) => (
                    <li key={item.id} className={s.job}>
                      <p className={s.when}>{item.period}</p>
                      <div>
                        <h3>{item.role}</h3>
                        {item.company && <p className={s.where}>{item.company}</p>}
                        {item.description && <p>{item.description}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}
            {view.education.length > 0 && (
              <section className={s.section} aria-labelledby="atelier-education">
                <h2 id="atelier-education">Education</h2>
                <ol>
                  {view.education.map((item) => (
                    <li key={item.id} className={s.job}>
                      <p className={s.when}>{item.period}</p>
                      <div>
                        <h3>{item.degree}</h3>
                        <p className={s.where}>{item.school}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}
            {view.skills.length > 0 && (
              <section id="skills" className={s.section} aria-labelledby="atelier-skills">
                <h2 id="atelier-skills">Practice</h2>
                <ul className={s.skills}>{view.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </section>
            )}
            {view.showContact && (
              <section id="contact" className={s.section} aria-labelledby="atelier-contact">
                <h2 id="atelier-contact">Contact</h2>
                <div className={s.contact}>
                  {view.emailHref && <TextLink href={view.emailHref}>{view.email}</TextLink>}
                  {view.phoneHref && <TextLink href={view.phoneHref}>{view.phone}</TextLink>}
                  {view.socials.map((link) => <TextLink key={link.key} href={link.href}>{link.label}</TextLink>)}
                </div>
              </section>
            )}
            <p className={s.fine}>{view.watermark ? "Free preview · Made with Folio" : view.name}</p>
          </main>
        </div>
      </div>
    </div>
  );
}
