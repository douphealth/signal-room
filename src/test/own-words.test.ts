import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { boardView, pageNow } from "@/lib/board";
import { pageFor } from "@/lib/pages";
import { SERVICES, serviceLevel, stateLabel, type Incident, type Reading } from "@/lib/services";
import { Inline } from "@/components/ArticleBody";

// Shapes taken from the official feeds on 1 January 2027; the texts are shortened.
const at = "2027-01-01T07:00:00Z";
const open = (more: Partial<Incident>): Incident => ({ id: "x", name: "Open", impact: "major", status: "identified", updatedAt: "2026-12-31T20:00:00Z", link: "https://example.com", affected: [], ...more });
const feed = (more: Partial<Reading>): Reading => ({ ok: true, fetchedAt: at, indicator: "none", description: "All Systems Operational", components: [{ name: "API", status: "operational" }], incidents: [], maintenances: [], ...more });
const service = (id: string) => SERVICES.find((s) => s.id === id)!;
const state = (id: string, r: Reading) => { const { level, byIncident } = serviceLevel(service(id), r); return stateLabel(level, byIncident); };

describe("the board never says more than the provider", () => {
  const render = feed({ incidents: [open({})] });
  const udemy = feed({ indicator: "minor", description: "Partially Degraded Service", components: [{ name: "Labs", status: "degraded_performance" }], incidents: [open({})] });
  const mongodb = feed({ incidents: [open({ status: "monitoring", updatedAt: "2026-09-03T10:00:00Z" })] });

  it("names an open incident beside green parts as what it is, whatever its impact", () => {
    expect(state("render", render)).toBe("Open incident");
    expect(state("render", feed({ incidents: [open({ impact: "critical" })] }))).toBe("Open incident");
    expect(state("udemy", udemy)).toBe("Degraded");
  });

  it("still calls an outage an outage when a part or the headline says so", () => {
    expect(state("render", feed({ components: [{ name: "API", status: "major_outage" }] }))).toBe("Major outage");
    expect(state("render", feed({ indicator: "major" }))).toBe("Major outage");
    expect(state("render", feed({ indicator: "critical" }))).toBe("Major outage");
    expect(state("render", feed({ indicator: "minor" }))).toBe("Degraded");
    // A headline of the whole company says nothing about one of its products.
    expect(state("github-copilot", feed({ indicator: "critical", components: [{ name: "Copilot", status: "operational" }] }))).toBe("Operational");
  });

  it("does not let an incident without news for two weeks colour today, but keeps it on the card", () => {
    expect(state("mongodb", mongodb)).toBe("Operational");
    expect(state("mongodb", feed({ incidents: [open({ updatedAt: "2026-12-20T07:00:00Z" })] }))).toBe("Open incident");
    const rows = boardView({ mongodb, render, udemy }).rows;
    const row = (id: string) => rows.find((r) => r.id === id)!;
    expect(row("mongodb")).toMatchObject({ level: "operational", says: "All Systems Operational", top: { updatedAt: "2026-09-03T10:00:00Z" } });
    expect(row("render")).toMatchObject({ level: "degraded", byIncident: true, says: "All Systems Operational" });
    expect(row("udemy")).toMatchObject({ level: "degraded", says: "Partially Degraded Service" });
    expect(row("udemy").byIncident).toBeUndefined();
  });

  it("passes the newest date of an open incident to the status page", () => {
    const now = pageNow(pageFor("mongodb")!, () => mongodb);
    expect([now.level, now.byIncident, now.incidentTotal, now.heardAt]).toEqual(["operational", false, 1, "2026-09-03T10:00:00Z"]);
  });
});

it("writes commands with an @ so that Cloudflare does not take them for a mail address", () => {
  const html = renderToString(createElement(Inline, { x: "Use `git clone ssh://git@ssh.github.com:443/OWNER/REPO.git` now." }));
  expect(html.replace(/<[^>]+>/g, "")).toContain("git clone ssh://git@ssh.github.com:443/OWNER/REPO.git");
  expect(html).not.toMatch(/[\w.+-]+@[\w-]+\.\w+/);
});
