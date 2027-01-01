// Small views of the feed readings, computed on the server, so that a page carries only what it shows:
// boardView for the home board (every service, but only a few incidents), pageNow and pageHistory for /status pages.
import {
  SERVICES, SOURCES, LEVEL_RANK, componentLevel, componentLabel, displayAffected, groupMaintenances, historyFor, historyStats, incidentMinutes, relevantIncidents, serviceLevel,
  type HistoryStats, type Incident, type Level, type MaintenanceGroup, type PastIncident, type Reading, type Service, type SourceIncident,
} from "@/lib/services";
import { serviceById, type StatusPageDef } from "@/lib/pages";

/** The provider's own words are only quoted briefly; every quote links to the original. */
export const QUOTE = 160;
export const quote = (t: string | undefined, max = QUOTE): string | undefined => {
  if (!t) return undefined;
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 20)).replace(/[\s.,;:–-]+$/, "")} …`;
};
export const brief = <T extends Incident>(i: T, max = QUOTE): T => {
  const out = { ...i, affected: displayAffected(i.affected).slice(0, 8) };
  const q = quote(i.latest, max);
  if (q) out.latest = q; else delete out.latest;
  return out;
};

export interface BoardRow {
  id: string; level: Level;
  /** Number of matched components, and the state of the first 24 as one letter each. */
  n: number; strip: string;
  stale?: true; synced?: string | undefined; changed?: string | undefined;
  /** The state comes from an open incident alone. */
  byIncident?: true;
  /** The provider's own headline, kept where the card shows a problem or an open incident. */
  says?: string;
  top?: { name: string; impact: string; updatedAt: string };
}
/** A maintenance group as the home page first shows it: the count and a few windows, without the provider's text. */
export interface BoardGroup { key: string; src: string; day: string; count: number; items: Pick<SourceIncident, "id" | "name" | "link" | "startsAt" | "endsAt" | "latest">[] }
export interface BoardView {
  at: string; rows: BoardRow[];
  incidents: SourceIncident[]; incidentTotal: number;
  groups: BoardGroup[]; groupTotal: number;
  sourcesCurrent: number; staleCount: number;
}
const LETTER: Record<Level, string> = { operational: "o", degraded: "d", partial: "p", major: "m", maintenance: "w", unknown: "u" };
export const LETTER_LEVEL: Record<string, Level> = Object.fromEntries(Object.entries(LETTER).map(([k, v]) => [v, k as Level]));

/** All readings in the order of SOURCES: Twilio stands before SendGrid, so an incident both feeds publish is Twilio's. */
const inOrder = (readings: Record<string, Reading>): [string, Reading][] => Object.keys(SOURCES).flatMap((key) => (readings[key] ? [[key, readings[key]] as [string, Reading]] : []));
/** Every open incident once, newest first. Two feeds of one provider (Twilio and SendGrid) publish the same ones. */
export function allIncidents(readings: Record<string, Reading>): SourceIncident[] {
  const seen = new Set<string>();
  return inOrder(readings).flatMap(([key, r]) => r.incidents.map((i) => ({ ...i, src: SOURCES[key]!.label })))
    .filter((i) => (seen.has(i.id) ? false : (seen.add(i.id), true)))
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
}
/** Planned maintenance of all providers, grouped by provider and day. */
export function allGroups(readings: Record<string, Reading>): MaintenanceGroup[] {
  const seen = new Set<string>();
  return groupMaintenances(inOrder(readings).flatMap(([key, r]) => r.maintenances.map((i) => ({ ...i, src: SOURCES[key]!.label })))
    .filter((i) => (seen.has(i.id) ? false : (seen.add(i.id), true))))
    .sort((a, b) => Date.parse(a.items[0]?.startsAt ?? a.day) - Date.parse(b.items[0]?.startsAt ?? b.day));
}

export function boardView(readings: Record<string, Reading>, limit = { incidents: 8, groups: 6, windows: 3 }): BoardView {
  const rows = SERVICES.map((s): BoardRow => {
    const r = readings[s.source];
    const { level, matched, byIncident } = serviceLevel(s, r);
    const top = relevantIncidents(s, r?.incidents ?? [])[0];
    const says = level !== "unknown" && (level !== "operational" || top) ? quote(r?.description, 60) : undefined;
    return {
      id: s.id, level, n: matched.length, strip: matched.slice(0, 24).map((c) => LETTER[componentLevel(c.status)]).join(""),
      ...(r?.stale ? { stale: true as const } : {}), synced: r?.fetchedAt, changed: r?.updatedAt,
      ...(byIncident ? { byIncident: true as const } : {}), ...(says ? { says } : {}),
      ...(top ? { top: { name: top.name, impact: top.impact, updatedAt: top.updatedAt } } : {}),
    };
  });
  const incidents = allIncidents(readings), groups = allGroups(readings);
  const all = inOrder(readings).map(([, r]) => r);
  return {
    at: all.reduce((m, r) => (r.fetchedAt > m ? r.fetchedAt : m), ""),
    rows,
    incidents: incidents.slice(0, limit.incidents).map((i) => brief(i)), incidentTotal: incidents.length,
    groups: groups.slice(0, limit.groups).map((g): BoardGroup => ({ key: g.key, src: g.src, day: g.day, count: g.items.length, items: g.items.slice(0, limit.windows).map(({ id, name, link, startsAt, endsAt }) => ({ id, name, link, ...(startsAt ? { startsAt } : {}), ...(endsAt ? { endsAt } : {}) })) })), groupTotal: groups.length,
    sourcesCurrent: all.filter((r) => r.ok && !r.stale).length, staleCount: all.filter((r) => r.stale).length,
  };
}

export interface PartNow { id: string; level: Level; byIncident?: true; components: { name: string; level: Level }[] }
export interface PageNow {
  ok: boolean; stale: boolean; level: Level; checkedAt: string; changedAt?: string | undefined;
  /** The state comes from an open incident alone: every part is marked better than that. */
  byIncident: boolean;
  /** The worst impact the provider gives its open incidents, and the day it last wrote about one of them. */
  impact?: string | undefined; heardAt?: string | undefined;
  /** The provider's own headline, e.g. "All Systems Operational". */
  headline?: string | undefined;
  components: { name: string; level: Level }[]; componentTotal: number;
  parts: PartNow[]; incidents: Incident[]; incidentTotal: number; work: Incident[];
  /** The provider gave up this status page; the value is the month of the last entry in the old feed. */
  retired?: string;
}
const states = (list: { name: string; status: string }[], max: number) => {
  const labels = list.map((c) => componentLabel(c.name));
  // Two parts with one name ("API v3" in the US and in the EU) are told apart by their group.
  const name = (full: string) => { const label = componentLabel(full); return labels.indexOf(label) === labels.lastIndexOf(label) ? label : full.replace(" > ", ": "); };
  // Anything that is not fine comes first, so a cut list never hides a problem.
  return list.map((c) => ({ name: name(c.name), level: componentLevel(c.status) })).sort((a, b) => LEVEL_RANK[b.level] - LEVEL_RANK[a.level]).slice(0, max);
};

export function pageNow(page: StatusPageDef, read: (source: string) => Reading | undefined): PageNow {
  const r = read(page.svc.source) ?? { ok: false, fetchedAt: new Date().toISOString(), components: [], incidents: [], maintenances: [] };
  const retired = SOURCES[page.svc.source]?.retired;
  // An abandoned feed says "operational" for ever, so nothing in it may be shown as today's state.
  if (retired) return { ok: r.ok, stale: false, level: "unknown", checkedAt: r.lastAttemptAt ?? r.fetchedAt, changedAt: r.updatedAt, byIncident: false, components: [], componentTotal: 0, parts: [], incidents: [], incidentTotal: 0, work: [], retired };
  const { level, matched, byIncident } = serviceLevel(page.svc, r);
  const open = r.ok ? relevantIncidents(page.svc, r.incidents) : [];
  const impact = ["critical", "major", "minor"].find((word) => open.some((i) => i.impact === word));
  return {
    ok: r.ok, stale: Boolean(r.stale), level, checkedAt: r.lastAttemptAt ?? r.fetchedAt, changedAt: r.updatedAt,
    byIncident, ...(impact ? { impact } : {}), ...(open.length ? { heardAt: open.reduce((m, i) => (i.updatedAt > m ? i.updatedAt : m), "") } : {}), headline: r.ok ? quote(r.description, 80) : undefined,
    components: states(matched, 24), componentTotal: matched.length,
    parts: page.parts.map(({ id }) => {
      const s = serviceById(id)!;
      const own = read(s.source) ?? r;
      const p = serviceLevel(s, own);
      return { id, level: p.level, ...(p.byIncident ? { byIncident: true as const } : {}), components: states(p.matched, 12) };
    }),
    incidents: open.slice(0, 6).map((i) => brief(i)), incidentTotal: open.length,
    work: (r.ok ? relevantIncidents(page.svc, r.maintenances) : []).slice(0, 4).map((i) => { const b = brief(i); delete b.latest; return b; }),
  };
}

export interface PastRow { id: string; name: string; impact: string; startedAt: string; minutes?: number | undefined; open: boolean; link: string }
export interface PageHistory {
  ok: boolean; unscoped: boolean; feedSize: number;
  stats: Omit<HistoryStats, "last"> & { lastAt?: string | undefined };
  rows: PastRow[];
}
export function pageHistory(svc: Service, h: { ok: boolean; fetchedAt: string; items: PastIncident[] }, max = 8): PageHistory {
  const feed = h.ok ? h.items : [];
  const { items, unscoped } = historyFor(svc, feed);
  const { last, ...stats } = historyStats(items, Date.parse(h.fetchedAt), feed);
  const rows = [...items].sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt)).slice(0, max)
    .map((i): PastRow => ({ id: i.id, name: quote(i.name, 110)!, impact: i.impact, startedAt: i.startedAt, minutes: incidentMinutes(i), open: !i.resolvedAt, link: i.link }));
  return { ok: h.ok, unscoped, feedSize: feed.length, stats: { ...stats, lastAt: last?.startedAt }, rows };
}
