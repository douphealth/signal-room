import { afterEach, describe, expect, it, vi } from "vitest";
import { boardReadings } from "@/lib/status.functions";

const silent = () => new Promise<Response>(() => {});
const answers = async () => Response.json({ github: { ok: true, fetchedAt: new Date().toISOString(), components: [], incidents: [], maintenances: [] } });

describe("reading the feeds for several visitors at once", () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

  // On Cloudflare a promise dies with the request that made it. Waiting for it answered the next visitor with an error page.
  it("never waits for the request of another visitor", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.stubGlobal("fetch", silent);
    void boardReadings(); // this visitor left before the feeds were read
    vi.stubGlobal("fetch", answers);
    const first = await boardReadings();
    expect(first["github"]?.ok).toBe(true);

    vi.setSystemTime(Date.now() + 60_000);
    vi.stubGlobal("fetch", silent);
    void boardReadings();
    expect(await boardReadings()).toBe(first); // the last readings, while another request renews them

    vi.setSystemTime(Date.now() + 20_000);
    vi.stubGlobal("fetch", answers);
    expect(await boardReadings()).not.toBe(first); // that request never came back, so this one reads for itself
  });
});