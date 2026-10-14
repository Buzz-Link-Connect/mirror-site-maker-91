import { describe, expect, it } from "vitest";
import { getSuburbInternalLinks } from "./suburbLinks";
import { SUBURBS } from "./site";

describe("suburb internal links", () => {
  it("links each target at most once on every suburb page", () => {
    for (const suburb of SUBURBS) {
      const targets = getSuburbInternalLinks(suburb).map((link) => link.href);
      expect(new Set(targets).size).toBe(targets.length);
    }
  });

  it("retains the local neighbours on small-region pages", () => {
    expect(getSuburbInternalLinks("Ringwood").map((link) => link.suburb)).toContain("Croydon");
    expect(getSuburbInternalLinks("Croydon").map((link) => link.suburb)).toContain("Ringwood");
    expect(getSuburbInternalLinks("Carnegie").map((link) => link.suburb)).toEqual(
      expect.arrayContaining(["Murrumbeena", "Hughesdale"]),
    );
  });
});