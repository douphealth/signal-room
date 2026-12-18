import { SERVICES, SOURCES, type Category, type Service } from "@/lib/services";

/** One indexable "Is X down?" page per tracked service, plus one per provider feed that has no service entry. */
const CAT: Record<string, Category> = {
  cursor: "AI", deepgram: "AI", pinecone: "AI", replit: "AI",
  linear: "Work", jira: "Work", confluence: "Work", trello: "Work", asana: "Work", zoom: "Work", dropbox: "Work", zapier: "Work", reddit: "Work", webflow: "Design",
  plaid: "Commerce",
};
const used = new Set(SERVICES.map((s) => s.source));
const extra: Service[] = Object.entries(SOURCES).filter(([k]) => !used.has(k)).map(([k, s]) => ({
  id: k, name: s.label, category: CAT[k] ?? "Developer", mark: s.label.slice(0, 2).toUpperCase(), source: k,
  note: `${s.label} platform status as published on its official status page`,
  tip: `Check whether the problem is limited to your account, region or network before assuming a ${s.label} outage, and compare with the official component list below.`,
}));
export const STATUS_PAGES: Service[] = [...SERVICES, ...extra];
export const statusPage = (slug: string) => STATUS_PAGES.find((s) => s.id === slug);

/**
 * Related status pages for one service: other products on the same provider feed first, then its neighbours in the same
 * category, alternating after and before it (wrapping round). Every page gets linked from about `n` others in its category;
 * taking the category's first `n` instead linked the same dozen services from everywhere and left the rest with none.
 */
export function relatedStatusPages(svc: Service, n = 12): Service[] {
  const out: Service[] = [];
  const add = (s: Service) => { if (s.id !== svc.id && !out.some((o) => o.id === s.id) && out.length < n) out.push(s); };
  STATUS_PAGES.filter((s) => s.source === svc.source).slice(0, 4).forEach(add);
  const ring = (list: Service[]) => {
    const i = list.findIndex((s) => s.id === svc.id), len = list.length;
    for (let k = 1; k < len && out.length < n; k++) { const s = list[(((i < 0 ? 0 : i) + (k % 2 ? (k + 1) / 2 : -k / 2)) % len + len) % len]; if (s) add(s); }
  };
  // Design has only a handful of services; it shares a neighbourhood with Work (Figma and Miro sit beside Jira and Confluence).
  const group = (c: Category) => (c === "Design" ? "Work" : c);
  ring(STATUS_PAGES.filter((s) => group(s.category) === group(svc.category)));
  if (out.length < n) ring(STATUS_PAGES);
  return out;
}
