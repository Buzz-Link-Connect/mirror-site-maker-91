import { describe, expect, it } from "vitest";
import { SE_SUBURBS, SE_SUBURB_META, seSuburbBySlug, seSuburbTitle } from "./southEastSuburbs";
import { SUBURBS } from "./site";

describe("south-east suburb pages", () => {
  it("has the 13 requested slugs and rejects others", () => {
    const slugs = ["berwick", "cranbourne", "clyde", "clyde-north", "officer", "hampton-park", "narre-warren", "pakenham", "springvale", "beaconsfield", "koo-wee-rup", "emerald", "bunyip"];
    expect(slugs.map((s) => seSuburbBySlug(s))).toEqual([...SE_SUBURBS]);
    expect(seSuburbBySlug("dandenong")).toBeUndefined();
    expect(SUBURBS).toHaveLength(42);
  });

  it("gives each suburb a unique title, a unique description under 155 chars and 3 FAQs", () => {
    const descs = SE_SUBURBS.map((s) => SE_SUBURB_META[s]!.description);
    expect(new Set(descs).size).toBe(13);
    for (const s of SE_SUBURBS) {
      const m = SE_SUBURB_META[s]!;
      expect(m.description.length).toBeLessThan(155);
      expect(seSuburbTitle(s)).toBe(`Plumber ${s} | $55 Call-Out, 24/7 | J.O. Plumbing`);
      expect(seSuburbTitle(s).length).toBeLessThan(60);
      expect(m.faqs).toHaveLength(3);
    }
  });
});
