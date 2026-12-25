import type { ReactNode } from "react";

// Header and footer of every page except the home board, which has its own header. All links are plain links on
// purpose: every page loads as a document of its own, so the ad script of one page never reaches a page without ads.
const NAV: [string, string][] = [["/", "Board"], ["/guides", "Guides"], ["/method", "Method"], ["/about", "About"]];
const FOOT: [string, string][] = [["/", "Status board"], ["/monitor", "Stack monitor"], ["/guides", "Guides"], ["/method", "Method"], ["/about", "About"], ["/contact", "Contact"], ["/terms", "Terms"], ["/privacy", "Privacy"]];

export function SiteHeader({ at }: { at?: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-4 sm:px-5">
        <a href="/" className="flex min-h-14 shrink-0 items-center gap-2 text-lg font-bold tracking-tight" aria-label="Signalroom home">
          <svg viewBox="0 0 38 38" className="h-7 w-7 text-primary" fill="none" aria-hidden="true"><path d="M4 21h6l5-10 7 18 5-11h7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span className="hidden sm:inline">signalroom<span className="text-primary">.</span></span>
        </a>
        <nav className="flex items-center text-sm text-muted-foreground" aria-label="Main navigation">
          {NAV.map(([href, label]) => <a key={href} href={href} aria-current={at === href ? "page" : undefined} className={`flex min-h-11 min-w-11 items-center justify-center px-2 transition hover:text-foreground sm:px-3 ${at === href ? "text-foreground" : ""}`}>{label}</a>)}
        </nav>
      </div>
    </header>
  );
}

export function FooterLinks({ className = "" }: { className?: string }) {
  return <nav aria-label="Site" className={`flex flex-wrap gap-x-4 ${className}`}>{FOOT.map(([href, label]) => <a key={href} href={href} className="flex min-h-11 min-w-11 items-center hover:text-foreground">{label}</a>)}</nav>;
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border py-8">
      <div className="mx-auto max-w-4xl px-4 text-sm text-muted-foreground sm:px-5">
        <FooterLinks />
        <p className="mt-3 text-xs">Signalroom is independent and not affiliated with any provider named here.</p>
      </div>
    </footer>
  );
}

/** Frame of a text page. */
export function TextPage({ at, title, lead, children }: { at?: string; title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <>
      <SiteHeader {...(at ? { at } : {})} />
      <main className="mx-auto max-w-3xl px-4 pb-4 pt-10 sm:px-5">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
        {lead && <div className="mt-4 text-lg leading-relaxed text-muted-foreground">{lead}</div>}
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
