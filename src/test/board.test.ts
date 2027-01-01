import { describe, expect, it } from "vitest";
import { QUOTE, allIncidents, boardView, pageNow, quote } from "@/lib/board";
import { pageFor } from "@/lib/pages";
import { SERVICES, SOURCES, type Incident, type Reading } from "@/lib/services";
import { bySource } from "@/lib/status.functions";
import { parseInline } from "@/lib/article";

const at = "2026-12-25T12:00:00Z";
const incident = (id: string, more: Partial<Incident> = {}): Incident => ({ id, name: `Incident ${id}`, impact: "minor", status: "investigating", updatedAt: at, link: `https://example.com/${id}`, affected: [], latest: "word ".repeat(100), ...more });
const reading = (more: Partial<Reading> = {}): Reading => ({ ok: true, fetchedAt: at, description: "All Systems Operational", components: [{ name: "API", status: "operational" }], incidents: [], maintenances: [], ...more });

describe("light board", () => {
  const all = Object.fromEntries(Object.keys(SOURCES).map((key) => [key, reading({ incidents: [incident(`one-${key}`)] })]));

  it("carries every service but only a few briefly quoted incidents", () => {
    const b = boardView(all);
    expect(b.rows.map((r) => r.id)).toEqual(SERVICES.map((s) => s.id));
    expect(b.incidents).toHaveLength(8);
    expect(b.incidentTotal).toBe(Object.keys(SOURCES).length);
    for (const i of b.incidents) expect(i.latest!.length).toBeLessThanOrEqual(QUOTE + 2);
    expect(JSON.stringify(b).length).toBeLessThan(60_000);
  });

  it("lists an incident that Twilio and SendGrid both publish once, as Twilio's", () => {
    const shared = { ...all, sendgrid: reading({ incidents: [incident("shared")] }), twilio: reading({ incidents: [incident("shared")] }) };
    const hits = allIncidents(shared).filter((i) => i.id === "shared");
    expect(hits.map((i) => i.src)).toEqual([SOURCES["twilio"]!.label]);
  });

  it("does not call a failed feed current", () => {
    const b = boardView({ ...all, github: { ...reading(), ok: false }, vercel: { ...reading(), stale: true } });
    expect(b.sourcesCurrent).toBe(Object.keys(SOURCES).length - 2);
    expect(b.staleCount).toBe(1);
    expect(b.rows.find((r) => r.id === "github")?.level).toBe("unknown");
  });
});

describe("retired status page", () => {
  it("is no reading on the board and counts neither as operational nor as a current feed", () => {
    const b = boardView(bySource(Object.keys(SOURCES).map((key) => [key, reading()] as const)));
    const row = b.rows.find((r) => r.id === "robinhood")!;
    expect([row.level, row.n, row.strip, row.changed]).toEqual(["unknown", 0, "", undefined]);
    expect(b.sourcesCurrent).toBe(Object.keys(SOURCES).length - 1);
    expect(b.rows.find((r) => r.id === "github")?.level).toBe("operational");
  });
});

describe("status page view", () => {
  const github = pageFor("github")!, twilio = pageFor("twilio")!;

  it("says when a state comes from an incident alone", () => {
    const now = pageNow(github, () => reading({ incidents: [incident("x", { impact: "critical" })] }));
    expect([now.level, now.byIncident, now.impact]).toEqual(["degraded", true, "critical"]);
    expect(now.headline).toBe("All Systems Operational");
    const broken = pageNow(github, () => reading({ components: [{ name: "API", status: "major_outage" }], incidents: [incident("x", { impact: "critical" })] }));
    expect(broken.byIncident).toBe(false);
  });

  it("reports no reading instead of green when the feed fails", () => {
    const now = pageNow(github, () => undefined);
    expect([now.ok, now.level, now.incidentTotal]).toEqual([false, "unknown", 0]);
  });

  it("never passes on the green light of a status page that was given up", () => {
    const now = pageNow(pageFor("robinhood")!, () => reading({ incidents: [incident("old")] }));
    expect([now.level, now.retired, now.headline, now.componentTotal, now.incidentTotal]).toEqual(["unknown", "April 2022", undefined, 0, 0]);
  });

  it("tells two parts with the same name apart", () => {
    const now = pageNow(twilio, () => reading({ components: [{ name: "MAIL SENDING US > API v3", status: "operational" }, { name: "MAIL SENDING EU > API v3", status: "major_outage" }] }));
    const names = now.parts.find((p) => p.id === "sendgrid")!.components.map((c) => c.name);
    expect(names).toEqual(["MAIL SENDING EU: API v3", "MAIL SENDING US: API v3"]);
  });

  it("cuts a quote at a word and marks the cut", () => {
    expect(quote("short")).toBe("short");
    expect(quote("word ".repeat(100))).toMatch(/word …$/);
    expect(quote(undefined)).toBeUndefined();
  });
});

describe("text reader", () => {
  it("reads bold, emphasis, code, links and sources, and sets quotation marks", () => {
    expect(parseInline('Say "yes" to **this**, *that* and `a "b"` [1] or [here](/method).')).toEqual([
      { k: "text", x: "Say \u201cyes\u201d to " }, { k: "b", x: "this" }, { k: "text", x: ", " }, { k: "i", x: "that" }, { k: "text", x: " and " }, { k: "code", x: 'a "b"' }, { k: "ref", n: 1 }, { k: "text", x: " or " }, { k: "a", x: "here", href: "/method" }, { k: "text", x: "." },
    ]);
  });
});
