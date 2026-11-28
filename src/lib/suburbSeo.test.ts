import { describe, expect, it } from "vitest";
import { buildSuburbSeo } from "./suburbSeo";
import { SUBURBS } from "./site";
import { SUBURB_META } from "./suburbs";

describe("suburb titles and descriptions", () => {
  const all = SUBURBS.map((s) => ({ s, seo: buildSuburbSeo(s, SUBURB_META[s]!) }));

  it("keeps every title under 60 chars, keyword first, with a hook", () => {
    for (const { s, seo } of all) {
      expect(seo.title.length).toBeLessThan(60);
      expect(seo.title.startsWith(`Plumber ${s}`)).toBe(true);
      expect(seo.title).toMatch(/4\.9★|\$55 Call-Out|24\/7/);
    }
    expect(new Set(all.map((a) => a.seo.title)).size).toBe(SUBURBS.length);
  });

  it("keeps every description whole, unique, under 155 chars and with a trust or price hook", () => {
    for (const { seo } of all) {
      expect(seo.description.length).toBeLessThan(155);
      expect(seo.description).not.toContain("…");
      expect(seo.description).toMatch(/4\.9★ from 330\+ Google reviews|\$55 weekday call-out/);
      expect(seo.description).not.toMatch(/no after-hours surcharge/i);
    }
    expect(new Set(all.map((a) => a.seo.description)).size).toBe(SUBURBS.length);
  });
});
