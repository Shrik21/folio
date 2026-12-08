import Link from "next/link";

const columns = [
  {
    title: "Product",
    links: [
      { name: "Templates", href: "/templates" },
      { name: "Features", href: "/features" },
      { name: "Pricing", href: "/pricing" },
      { name: "Examples", href: "/examples" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Guides", href: "/guides" },
      { name: "Resume to portfolio", href: "/guides/resume-to-portfolio" },
      { name: "Portfolio for developers", href: "/guides/developers" },
      { name: "Portfolio for designers", href: "/guides/designers" },
      { name: "About", href: "/about" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Account",
    links: [
      { name: "Sign in", href: "/login" },
      { name: "Create account", href: "/signup" },
      { name: "Privacy", href: "/privacy" },
      { name: "Terms", href: "/terms" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-border bg-surface" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 text-xl font-semibold tracking-tight" aria-label="Folio home">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-foreground font-display text-[15px] font-bold text-background" aria-hidden>
              f
            </span>
            <span className="font-display">
              folio<span className="text-accent">.</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-muted">Your experience. Your space on the internet.</p>
          <Link
            href="/signup"
            className="mt-6 inline-flex min-h-10 items-center rounded-lg border border-border px-4 text-sm font-medium transition-colors hover:border-foreground"
          >
            Build my portfolio
          </Link>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="text-sm font-semibold text-foreground">{column.title}</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-foreground">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {year} Folio</p>
          <p>Made for people whose work deserves more than a PDF.</p>
        </div>
      </div>
    </footer>
  );
}
