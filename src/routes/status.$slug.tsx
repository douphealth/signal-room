import { createFileRoute, notFound } from "@tanstack/react-router";
import { queryOptions, useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getPageHistory, getPageNow } from "@/lib/status.functions";
import { LEVEL_LABEL, QUIET_DAYS, SOURCES, daysSince, fmtDuration, stateLabel, type Incident, type Level } from "@/lib/services";
import { pageFor, relatedPages, serviceById, type StatusPageDef } from "@/lib/pages";
import type { PageHistory, PageNow } from "@/lib/board";
import { parseArticle, type Article } from "@/lib/article";
import { ArticleBody, OnThisPage, Sources } from "@/components/ArticleBody";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { OfferSlot } from "@/components/OfferSlot";
import { PASSWORD_MANAGER_PAGES } from "@/monetize.config";

const TEXTS = import.meta.glob<string>("../content/status/*.md", { query: "?raw", import: "default" });
const nowQuery = (slug: string) => queryOptions({ queryKey: ["page-now", slug], queryFn: () => getPageNow({ data: { slug } }), refetchInterval: 60_000, staleTime: 30_000 });
const day = (iso?: string) => (iso ? new Date(iso).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" }) : "—");
const fmt = (iso?: string) => (iso ? new Date(iso).toUTCString().replace(" GMT", " UTC") : "—");

export const Route = createFileRoute("/status/$slug")({
  // The readings are in the page already and useQuery renews them; a failed reload must never replace the page.
  staleTime: Infinity,
  loader: async ({ params }) => {
    const page = pageFor(params.slug);
    if (!page) throw notFound();
    const load = page.kind === "guide" ? TEXTS[`../content/status/${page.slug}.md`] : undefined;
    const [text, now, hist] = await Promise.all([load ? load() : "", getPageNow({ data: { slug: page.slug } }), getPageHistory({ data: { slug: page.slug } })]);
    return { slug: page.slug, text, now, hist };
  },
  head: ({ loaderData }) => {
    const page = loaderData ? pageFor(loaderData.slug) : undefined;
    if (!page) return { meta: [{ title: "Service not found | Signalroom" }, { name: "robots", content: "noindex" }] };
    return { meta: [
      { title: page.kind === "guide" ? page.title : `${page.title} | Signalroom` },
      { name: "description", content: page.desc },
      { property: "og:title", content: page.title }, { property: "og:description", content: page.desc },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
      // Pages that only show a live reading stay open for visitors but out of the search index (see lib/pages.ts).
      ...(page.kind === "live" ? [{ name: "robots", content: "noindex, follow" }] : []),
    ] };
  },
  notFoundComponent: () => <><SiteHeader /><main className="mx-auto max-w-xl px-5 py-24 text-center"><h1 className="text-4xl font-bold">Service not tracked</h1><p className="mt-3 text-muted-foreground">There is no status page at this address.</p><a href="/" className="mt-6 inline-flex min-h-11 items-center text-primary">Back to the status board</a></main><SiteFooter /></>,
  component: StatusPage,
});

const TONE: Record<Level, string> = { operational: "text-ok", degraded: "text-warn", partial: "text-partial", major: "text-major", maintenance: "text-maint", unknown: "text-unknown" };
const DOT: Record<Level, string> = { operational: "bg-ok", degraded: "bg-warn", partial: "bg-partial", major: "bg-major", maintenance: "bg-maint", unknown: "bg-unknown" };

function verdict(name: string, { level, byIncident, impact, heardAt, checkedAt, components, incidentTotal, retired }: PageNow, label: string): string {
  if (retired) return `No official feed can say it. ${label} has retired its public status page, and the old feed, last written to in ${retired}, still claims that all is well. Below is how to find out for yourself.`;
  if (level === "operational") {
    const fine = `No. ${name} is operational according to ${label}'s official status page`;
    if (!incidentTotal) return `${fine}, with no active incident affecting it.`;
    const many = incidentTotal > 1, quiet = daysSince(heardAt, checkedAt);
    return `${fine}. It still lists ${many ? "incidents" : "an incident"} as open${quiet >= QUIET_DAYS ? `, but has not written about ${many ? "them" : "it"} for ${quiet} days (last on ${day(heardAt)})` : impact ? "" : `, without calling ${many ? "them" : "it"} a problem`}.`;
  }
  if (level === "maintenance") return `${name} is under scheduled maintenance according to ${label}'s official status page. Some features may be briefly unavailable.`;
  if (level === "unknown") return `We could not get a current reading for ${name} from ${label}'s official status feed. Check the official page linked below.`;
  if (byIncident) return `In part. ${!components.length ? `${label}'s headline is milder` : components.every((c) => c.level === "operational") ? `All parts of ${name} are marked as working` : `No part of ${name} is marked as badly as that`}, but the official status page also lists an open incident with the impact "${impact ?? "minor"}".`;
  if (level === "degraded") return `Partly. ${name} works, but its official status page reports a minor problem or reduced speed.`;
  if (level === "partial") return `Partly. The official status page reports a partial outage of ${name}: some customers or functions are affected.`;
  return `Yes, at least in part. The official status page rates a current problem with ${name} as major.`;
}

function State({ level, byIncident }: { level: Level; byIncident?: boolean | undefined }) {
  return <span className={`inline-flex items-center gap-2 whitespace-nowrap font-medium ${TONE[level]}`}><span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${DOT[level]}`} />{stateLabel(level, byIncident)}</span>;
}

function StatusPage() {
  const { slug, text, now: first, hist } = Route.useLoaderData();
  const page = pageFor(slug)!;
  const src = SOURCES[page.svc.source]!;
  const { data: now } = useQuery({ ...nowQuery(slug), initialData: first, initialDataUpdatedAt: Date.parse(first.checkedAt) || 0 });
  const name = page.svc.name;
  const article: Article | null = text ? parseArticle(text) : null;
  const firstHeading = article ? article.blocks.findIndex((b) => b.t === "h2") : -1;
  const lead = article ? { ...article, blocks: article.blocks.slice(0, firstHeading) } : null;
  const body = article ? { ...article, blocks: article.blocks.slice(firstHeading) } : null;
  const toc = [
    ...(page.parts.length ? [{ id: "parts", label: `${name}, part by part` }] : []),
    ...(now.retired ? [] : [{ id: "incidents", label: "Open incidents" }]),
    ...(body?.blocks.flatMap((b) => (b.t === "h2" ? [{ id: b.id, label: b.x }] : [])) ?? []),
    { id: "latest", label: now.retired ? "Last entries of the old feed" : "Newest entries in the feed" },
  ];
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 pt-8 sm:px-5">
        <a href="/" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft aria-hidden="true" className="h-4 w-4" />All services</a>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{page.svc.category} · live status</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-6xl">Is {name} down?</h1>
        <section className="mt-8 rounded-2xl border border-border bg-card p-6" aria-live="polite">
          <p className={`font-mono text-sm font-semibold uppercase ${TONE[now.level]}`}>{stateLabel(now.level, now.byIncident)}{now.stale ? " · cached reading" : ""}</p>
          <p className="mt-3 text-xl leading-relaxed">{verdict(name, now, src.label)}{now.incidentTotal > 0 && <> <a href="#incidents" className="text-primary underline underline-offset-4">See the {now.incidentTotal === 1 ? "open incident" : `${now.incidentTotal} open incidents`}</a>.</>}</p>
          <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">{now.retired ? <>Old feed read {fmt(now.checkedAt)}</> : <>Checked {fmt(now.checkedAt)} · provider updated {fmt(now.changedAt)}</>}{now.headline && <> · provider&apos;s headline <q data-provider>{now.headline}</q></>} · source <a href={src.page} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-foreground">{src.label} status <ArrowUpRight aria-hidden="true" className="inline h-3 w-3" /></a></p>
        </section>

        {lead && <div className="mt-2 text-lg"><ArticleBody article={lead} /></div>}
        {article && <OnThisPage items={toc} />}

        {page.parts.length > 0 && <Parts page={page} now={now} />}
        {!now.retired && <OpenIncidents name={name} now={now} official={src.page} />}
        {now.components.length > 1 && <Components name={name} now={now} official={src.page} />}
        {now.work.length > 0 && <section className="mt-12"><h2 className="text-2xl font-bold tracking-tight">Planned maintenance</h2><ul className="mt-3 text-sm">{now.work.map((m) => <li key={m.id}><a data-provider href={m.link} target="_blank" rel="noreferrer" className="flex min-h-11 flex-wrap items-center gap-x-3 hover:text-primary">{m.name}<span className="font-mono text-[11px] text-muted-foreground">{fmt(m.startsAt)} to {fmt(m.endsAt)}</span></a></li>)}</ul></section>}

        {body ? <ArticleBody article={body} /> : <FirstChecks page={page} official={src.page} label={src.label} />}
        <History name={name} label={src.label} hist={hist} retired={now.retired} />
        {PASSWORD_MANAGER_PAGES.has(page.svc.id) && <OfferSlot id="password-manager" context={name} />}
        {article && <Sources article={article} />}

        <section className="mt-12"><h2 className="text-2xl font-bold tracking-tight">Status guides for other services</h2>
          <div className="mt-4 flex flex-wrap gap-2">{relatedPages(page).map((p) => <a key={p.slug} href={`/status/${p.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-sm hover:border-primary">{p.svc.name}</a>)}<a href="/#all-services" className="inline-flex min-h-11 items-center px-2 text-sm text-primary">All services</a></div></section>
      </main>
      <SiteFooter />
    </>
  );
}

/** One block per product of the company; old addresses such as /status/github-actions lead here. */
function Parts({ page, now }: { page: StatusPageDef; now: PageNow }) {
  return <section className="mt-12" aria-labelledby="parts"><h2 id="parts" className="scroll-mt-20 text-2xl font-bold tracking-tight">{page.svc.name}, part by part</h2>
    <div className="mt-4 grid gap-3 md:grid-cols-2">{page.parts.map(({ id, anchor }) => {
      const s = serviceById(id)!, part = now.parts.find((p) => p.id === id);
      return <article key={id} id={anchor} className="scroll-mt-20 rounded-2xl border border-border bg-card p-5 target:border-primary">
        <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-lg font-semibold">{s.name}</h3><span className="text-sm"><State level={part?.level ?? "unknown"} byIncident={part?.byIncident} /></span></div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.note}. {s.tip}</p>
        {part && part.components.length > 1 && <ul className="mt-3 space-y-1 text-sm">{part.components.map((c, i) => <li key={i} className="flex justify-between gap-3"><span data-provider className="min-w-0 break-words text-muted-foreground">{c.name}</span><State level={c.level} /></li>)}</ul>}
      </article>;
    })}</div>
  </section>;
}

function OpenIncidents({ name, now, official }: { name: string; now: PageNow; official: string }) {
  return <section className="mt-12" aria-labelledby="incidents"><h2 id="incidents" className="scroll-mt-20 text-2xl font-bold tracking-tight">Open {name} incidents</h2>
    {now.incidents.length ? <><ul className="mt-4 space-y-3">{now.incidents.map((i: Incident) => <li key={i.id} className="rounded-xl border border-border p-4">
      <a href={i.link} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-semibold hover:text-primary"><span><span data-provider>{i.name}</span> <ArrowUpRight aria-hidden="true" className="inline h-3 w-3" /></span></a>
      <p className="font-mono text-[11px] text-muted-foreground">{i.status.replaceAll("_", " ")} · impact {i.impact}{i.createdAt ? ` · opened ${day(i.createdAt)}` : ""} · updated {fmt(i.updatedAt)}{daysSince(i.updatedAt, now.checkedAt) >= QUIET_DAYS ? `, ${daysSince(i.updatedAt, now.checkedAt)} days ago` : ""}</p>
      {i.latest && <p className="mt-2 text-sm text-muted-foreground">Provider: <q data-provider cite={i.link}>{i.latest}</q></p>}</li>)}</ul>
      {now.incidentTotal > now.incidents.length && <p className="mt-3 text-sm text-muted-foreground">{now.incidentTotal - now.incidents.length} more on the <a href={official} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4">official status page</a>.</p>}</>
      : <p className="mt-3 text-muted-foreground">{now.ok ? `No unresolved incident affecting ${name} is published right now.` : "The feed could not be read a moment ago, so open incidents are unknown."}</p>}
  </section>;
}

function Components({ name, now, official }: { name: string; now: PageNow; official: string }) {
  return <section className="mt-12"><h2 id="components" className="scroll-mt-20 text-2xl font-bold tracking-tight">Parts {name} reports on</h2>
    <ul data-provider className="mt-4 grid gap-x-8 rounded-xl border border-border px-4 py-2 text-sm sm:grid-cols-2">{now.components.map((c, i) => <li key={i} className="flex items-center justify-between gap-3 py-1.5"><span className="min-w-0 break-words">{c.name}</span><State level={c.level} /></li>)}</ul>
    {now.componentTotal > now.components.length && <p className="mt-3 text-sm text-muted-foreground">{now.components.length} of {now.componentTotal} parts, problems first. The full list is on the <a href={official} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4">official page</a>.</p>}
  </section>;
}

function FirstChecks({ page, official, label }: { page: StatusPageDef; official: string; label: string }) {
  return <section className="mt-12"><h2 className="text-2xl font-bold tracking-tight">What to check first</h2>
    <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground"><li>{page.svc.tip}</li><li>Open the <a href={official} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4">{label} status page</a> for the full text of every incident.</li><li>If the page says all is well and it still fails for you, read <a href="/guides/whose-fault-error-codes" className="text-primary underline underline-offset-4">what error codes say about whose fault it is</a>.</li></ul>
  </section>;
}

function Tile({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl border border-border p-4"><dt className="font-mono text-[11px] uppercase text-muted-foreground">{label}</dt><dd className="mt-1 text-lg font-semibold">{value}</dd></div>;
}

function History({ name, label, hist, retired }: { name: string; label: string; hist: PageHistory; retired?: string | undefined }) {
  const st = hist.stats;
  return <section className="mt-12" aria-labelledby="latest"><h2 id="latest" className="scroll-mt-20 text-2xl font-bold tracking-tight">{retired ? "Last entries of the old feed" : "Newest entries in the feed"}</h2>
    {!hist.ok ? <p className="mt-3 text-muted-foreground">{label}&apos;s incident history could not be read a moment ago.</p>
      : !st.total ? <p className="mt-3 text-muted-foreground">None of the {hist.feedSize} newest incidents in {label}&apos;s feed names {name}.</p>
      : <>
        {retired ? <p className="mt-2 text-sm text-muted-foreground">{label} stopped writing here in {retired}. The list says nothing about today.</p> : <><p className="mt-2 text-sm text-muted-foreground">Counted live from {label}&apos;s feed, which reaches back to {day(st.since)}.{hist.unscoped ? ` The feed does not name the affected product, so these entries cover all of ${label}.` : ""}{st.exact90 ? "" : " A plus sign means the feed ends before the period does."}</p>
        <dl className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          <Tile label="Last incident" value={day(st.lastAt)} /><Tile label="Past 30 days" value={`${st.last30}${st.exact30 ? "" : "+"}`} />
          <Tile label="Past 90 days" value={`${st.last90}${st.exact90 ? "" : "+"}`} /><Tile label="Median fix time" value={st.medianMinutes !== undefined ? fmtDuration(st.medianMinutes) : "—"} />
        </dl></>}
        <ul className="mt-4 divide-y divide-border rounded-xl border border-border text-sm">{hist.rows.map((i) => <li key={i.id}><a href={i.link} target="_blank" rel="noreferrer" className="grid min-h-11 gap-x-4 gap-y-1 p-3 hover:bg-accent/40 sm:grid-cols-[6.5rem_1fr_auto]"><span className="font-mono text-xs text-muted-foreground sm:pt-0.5">{day(i.startedAt)}</span><span data-provider className="min-w-0 break-words">{i.name}</span><span className="font-mono text-xs text-muted-foreground sm:pt-0.5">{i.impact} · {i.minutes !== undefined ? fmtDuration(i.minutes) : i.open ? "open" : "—"}</span></a></li>)}</ul>
      </>}
  </section>;
}
