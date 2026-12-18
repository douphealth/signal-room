import { describe, expect, it } from "vitest";
import { STATUS_PAGES, relatedStatusPages } from "@/lib/status-pages";

describe("relatedStatusPages", () => {
  it("links every status page from several others and never links a page to itself", () => {
    const inbound = new Map<string, number>();
    for (const s of STATUS_PAGES) {
      const rel = relatedStatusPages(s);
      expect(rel.some((r) => r.id === s.id)).toBe(false);
      expect(new Set(rel.map((r) => r.id)).size).toBe(rel.length);
      expect(rel.length).toBe(Math.min(12, STATUS_PAGES.length - 1));
      for (const r of rel) inbound.set(r.id, (inbound.get(r.id) ?? 0) + 1);
    }
    const min = Math.min(...STATUS_PAGES.map((s) => inbound.get(s.id) ?? 0));
    expect(min).toBeGreaterThanOrEqual(5);
  });
  it("puts other products from the same provider feed first", () => {
    const s = STATUS_PAGES.find((x) => STATUS_PAGES.filter((y) => y.source === x.source).length > 1)!;
    expect(relatedStatusPages(s)[0]?.source).toBe(s.source);
  });
});
