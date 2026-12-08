import Link from "next/link";

export type LegalSection = { title: string; items: string[] };

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Plain-language legal page: a short header, then titled sections of short statements. */
export function LegalPage({ eyebrow, title, lead, updated, sections }: { eyebrow: string; title: string; lead: string; updated: string; sections: LegalSection[] }) {
  return (
    <main id="main-content" className="relative overflow-x-clip">
      <header className="relative isolate">
        <div className="hero-bg" aria-hidden />
        <div className="mx-auto max-w-3xl px-4 pt-14 pb-10 sm:px-6 sm:pt-20">
          <p className="text-sm font-medium text-accent">{eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-8 text-muted">{lead}</p>
          <p className="mt-6 text-sm text-muted">Last updated {updated}</p>
        </div>
      </header>
      <div className="mx-auto max-w-3xl border-t border-border px-4 pt-10 pb-20 sm:px-6 sm:pb-28">
        <div className="space-y-10">
          {sections.map((section) => (
            <section key={section.title} aria-labelledby={`legal-${slug(section.title)}`}>
              <h2 id={`legal-${slug(section.title)}`} className="font-display text-2xl font-semibold tracking-tight">
                {section.title}
              </h2>
              <ul className="mt-4 space-y-3">
                {section.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[16px] leading-7">
                    <span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-12 rounded-2xl border border-border bg-surface p-5 text-sm leading-6 text-muted">
          Questions about this page? See{" "}
          <Link href="/contact" className="font-medium text-accent underline-offset-4 hover:underline">
            Contact
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
