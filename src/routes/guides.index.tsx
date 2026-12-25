import { createFileRoute } from "@tanstack/react-router";
import { GUIDES } from "@/lib/guides";
import { PAGES } from "@/lib/pages";
import { TextPage } from "@/components/SiteChrome";

const DESC = "Guides from Signalroom: reading status pages and error codes, how long outages last, machine-readable feeds, fallbacks, and one status guide per service.";
export const Route = createFileRoute("/guides/")({
  head: () => ({ meta: [{ title: "Guides to outages, status pages and error codes | Signalroom" }, { name: "description", content: DESC }, { property: "og:title", content: "Signalroom guides" }, { property: "og:description", content: DESC }, { property: "og:type", content: "website" }] }),
  component: GuidesPage,
});

const WHY: Record<string, string> = {
  "how-to-read-a-status-page": "Start here if you only ever look at the colour.",
  "whose-fault-error-codes": "For the moment when something fails and you need to know where to look.",
  "how-long-outages-last": "Our own count, with the raw numbers and their weak spots.",
  "machine-readable-status-feeds": "For anyone who wants to build an alert or a board of their own.",
  "set-up-a-fallback": "Before the next outage, not during it.",
};

function GuidesPage() {
  const groups = new Map<string, typeof PAGES>();
  for (const p of PAGES) if (p.kind === "guide") groups.set(p.svc.category, [...(groups.get(p.svc.category) ?? []), p]);
  return (
    <TextPage at="/guides" title="Guides" lead="Two kinds of text live here: guides about outages in general, and one status guide for each service where we could read enough of the provider's own documents to say something useful.">
      <h2 className="mt-12 text-2xl font-bold tracking-tight">Outages in general</h2>
      <ul className="mt-4 space-y-3">{GUIDES.map((g) => <li key={g.slug}><a href={`/guides/${g.slug}`} className="block rounded-2xl border border-border bg-card p-5 transition hover:border-primary/60"><span className="block text-lg font-semibold">{g.h1}</span><span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{WHY[g.slug]}</span></a></li>)}</ul>
      <h2 className="mt-12 text-2xl font-bold tracking-tight">Status guides by service</h2>
      <p className="mt-2 leading-relaxed text-muted-foreground">Each one shows the live state, explains which error points to whom, and says what the provider&apos;s incident history shows.</p>
      <div className="mt-4 grid gap-x-8 sm:grid-cols-2">{[...groups].map(([name, pages]) => <section key={name} className="mt-4"><h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{name}</h3><ul className="mt-1">{pages.map((p) => <li key={p.slug}><a href={`/status/${p.slug}`} className="flex min-h-11 items-center hover:text-primary">{p.svc.name}</a></li>)}</ul></section>)}</div>
      <p className="mt-6 leading-relaxed text-muted-foreground">Every other service we read is on <a className="text-primary underline underline-offset-4" href="/#all-services">the board</a>, with its live state but without a guide.</p>
    </TextPage>
  );
}
