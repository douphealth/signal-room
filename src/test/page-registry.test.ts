import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GUIDE_PAGES, JOINED_IDS, PAGES, adsAllowed, joinedRedirect, pageFor, relatedPages, serviceById, statusPath } from "@/lib/pages";
import { GUIDES } from "@/lib/guides";
import { SERVICES, SOURCES } from "@/lib/services";
import { parseArticle, parseInline, type Article } from "@/lib/article";
import { seoPreflight } from "@/lib/seo-edge";
import { SEO, seoPages } from "@/seo.config";

const read = (path: string) => parseArticle(readFileSync(`src/content/${path}.md`, "utf8"));
const files = (dir: string) => readdirSync(`src/content/${dir}`).map((f) => f.replace(/\.md$/, "")).sort();
const guides = PAGES.filter((p) => p.kind === "guide");
/** Ids the status page itself uses; an article heading or a part must not take them. */
const PAGE_IDS = ["parts", "incidents", "components", "latest", "sources"];

const inlineTexts = (a: Article) => a.blocks.flatMap((b) => ("rows" in b ? [...b.head, ...b.rows.flat()] : Array.isArray(b.x) ? b.x : [b.x]));

describe("page registry", () => {
  it("gives every service one address, and every old address an answer", () => {
    for (const s of SERVICES) {
      const path = statusPath(s.id).split("#")[0]!;
      expect(pageFor(path.replace("/status/", "")), s.id).toBeDefined();
      if (JOINED_IDS.includes(s.id)) expect(joinedRedirect(s.id)).toBe(statusPath(s.id));
      else { expect(joinedRedirect(s.id)).toBeNull(); expect(pageFor(s.id)).toBeDefined(); }
    }
    expect(new Set(PAGES.map((p) => p.slug)).size).toBe(PAGES.length);
  });

  it("sends a joined product to its own part in one step, with every spelling of the address", () => {
    for (const id of JOINED_IDS) {
      const target = `${SEO.origin}${statusPath(id)}`;
      expect(target).toContain("#");
      for (const from of [`https://signalroom.store/status/${id}`, `https://signalroom.store/status/${id}/`, `https://www.signalroom.store/status/${id}`, `https://${SEO.pagesDevHost}/status/${id}/`]) {
        const res = seoPreflight(new Request(from))!;
        expect(res.status).toBe(301);
        expect(res.headers.get("location")).toBe(target);
      }
      const res = seoPreflight(new Request(`https://signalroom.store/status/${id}?utm_source=x`))!;
      expect(res.headers.get("location")).toBe(target.replace("#", "?utm_source=x#"));
      const page = pageFor(statusPath(id).split("#")[0]!.replace("/status/", ""))!;
      expect(page.parts.some((p) => p.id === id && p.anchor === target.split("#")[1])).toBe(true);
      expect(serviceById(id)).toBeDefined();
    }
  });

  it("leaves pages that exist alone", () => {
    for (const p of PAGES) expect(seoPreflight(new Request(`https://signalroom.store/status/${p.slug}`)), p.slug).toBeNull();
  });

  it("keeps ads, sitemap and the kind of page in step", () => {
    const listed = seoPages().map((p) => p.path);
    expect(new Set(listed).size).toBe(listed.length);
    for (const p of PAGES) {
      expect(adsAllowed(`/status/${p.slug}`), p.slug).toBe(p.kind === "guide");
      expect(listed.includes(`/status/${p.slug}`), p.slug).toBe(p.kind === "guide");
    }
    for (const path of ["/monitor", "/privacy", "/terms", "/about", "/contact", "/guides", "/status/none", "/guides/none"]) expect(adsAllowed(path), path).toBe(false);
    for (const path of ["/", "/method", ...GUIDES.map((g) => `/guides/${g.slug}`)]) { expect(adsAllowed(path), path).toBe(true); expect(listed).toContain(path); }
    expect(listed.includes("/contact")).toBe(Boolean(SEO.contactEmail));
  });

  it("links every guide page from others, never to itself and never to a page out of the index", () => {
    const inbound = new Map<string, number>();
    for (const p of PAGES) {
      const rel = relatedPages(p);
      expect(rel.length).toBe(8);
      expect(new Set(rel.map((r) => r.slug)).size).toBe(rel.length);
      expect(rel.some((r) => r.slug === p.slug || r.kind !== "guide")).toBe(false);
      for (const r of rel) inbound.set(r.slug, (inbound.get(r.slug) ?? 0) + 1);
    }
    for (const p of guides) expect(inbound.get(p.slug) ?? 0, p.slug).toBeGreaterThanOrEqual(3);
  });

  it("gives every indexable page a title and a description of its own", () => {
    const all = [...guides.map((p) => [p.title, p.desc] as const), ...GUIDES.map((g) => [g.title, g.desc] as const)];
    expect(new Set(all.map(([t]) => t)).size).toBe(all.length);
    expect(new Set(all.map(([, d]) => d)).size).toBe(all.length);
    for (const [t, d] of all) { expect(t.length, t).toBeLessThanOrEqual(70); expect(d.length, d).toBeGreaterThan(70); expect(d.length, d).toBeLessThanOrEqual(190); }
  });
});

describe("texts", () => {
  it("has exactly one file for every guide page and every guide", () => {
    expect(files("status")).toEqual(Object.keys(GUIDE_PAGES).sort());
    expect(files("guides")).toEqual(GUIDES.map((g) => g.slug).sort());
  });

  const known = new Set<string>(["/", "/monitor", "/method", "/about", "/contact", "/terms", "/privacy", "/guides", "/api/status.json", ...PAGES.map((p) => `/status/${p.slug}`), ...GUIDES.map((g) => `/guides/${g.slug}`)]);
  const all = [...files("status").map((f) => `status/${f}`), ...files("guides").map((f) => `guides/${f}`), ...files("pages").map((f) => `pages/${f}`)];
  it.each(all)("%s: sources, links and ids are complete", (path) => {
    const a = read(path), text = inlineTexts(a).join("\n");
    const ids = a.blocks.flatMap((b) => (b.t === "h2" || b.t === "h3" ? [b.id] : []));
    expect(new Set(ids).size).toBe(ids.length);
    if (path.startsWith("status/")) {
      const page = pageFor(path.slice(7))!;
      for (const id of ids) { expect(PAGE_IDS).not.toContain(id); expect(page.parts.map((p) => p.anchor)).not.toContain(id); }
      expect(ids).toContain("history");
    }
    const prose = text.replace(/`[^`]*`/g, "");
    const used = new Set([...prose.matchAll(/\[(\d+)\](?!\()/g)].map((m) => Number(m[1])));
    expect([...used].sort((x, y) => x - y)).toEqual(a.sources.map((s) => s.n).sort((x, y) => x - y));
    if (a.sources.length) expect(a.read).toMatch(/^\d{4}-\d\d-\d\d$/);
    for (const [, href] of prose.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^https:\/\//.test(href!)) continue;
      const [p, hash] = href!.split("#");
      if (p) expect(known.has(p), `${path} -> ${href}`).toBe(true);
      else expect(ids, `${path} -> ${href}`).toContain(hash);
    }
    // Signs the reader does not know would show up raw on the page.
    for (const t of inlineTexts(a)) for (const p of parseInline(t)) if (p.k === "text") expect(p.x, path).not.toMatch(/\*|`|\]\(|\{#|^#/);
    for (const b of a.blocks) if (b.t === "table") for (const r of b.rows) expect(r.length, `${path}: ${r[0]}`).toBe(b.head.length);
  });

  it("names only feeds that exist", () => {
    for (const p of PAGES) expect(SOURCES[p.svc.source], p.slug).toBeDefined();
  });
});
