import { describe, it, expect } from "vitest";
import { SUBURBS } from "@/lib/site";
import { SUBURB_META } from "@/lib/suburbs";
import { getSuburbInternalLinks, slugifySuburb } from "@/lib/suburbLinks";

const validSlugs = new Set(SUBURBS.map(slugifySuburb));

describe("suburb internal-link audit", () => {
  it("every suburb has metadata", () => {
    for (const s of SUBURBS) {
      expect(SUBURB_META[s], `Missing SUBURB_META for ${s}`).toBeDefined();
    }
  });

  it("each suburb only links to valid nearby suburbs (never itself)", () => {
    for (const suburb of SUBURBS) {
      const links = getSuburbInternalLinks(suburb);
      const selfSlug = slugifySuburb(suburb);
      for (const l of links) {
        const targetSlug = l.href.replace("/areas/", "");
        expect(validSlugs.has(targetSlug), `${suburb} links to unknown suburb slug ${targetSlug}`).toBe(true);
        expect(targetSlug, `${suburb} should not link to itself`).not.toBe(selfSlug);
      }
    }
  });

  it("each suburb's outgoing anchor texts are unique on its own page", () => {
    for (const suburb of SUBURBS) {
      const anchors = getSuburbInternalLinks(suburb).map((l) => l.anchor);
      const dupes = anchors.filter((a, i) => anchors.indexOf(a) !== i);
      expect(dupes, `Duplicate anchor text on ${suburb} page: ${dupes.join(" | ")}`).toEqual([]);
    }
  });

  it("internal anchor text is unique across the entire site", () => {
    const seen = new Map<string, string>();
    const collisions: string[] = [];
    for (const suburb of SUBURBS) {
      for (const l of getSuburbInternalLinks(suburb)) {
        const prev = seen.get(l.anchor);
        if (prev && prev !== suburb) {
          collisions.push(`"${l.anchor}" appears on both ${prev} and ${suburb}`);
        } else {
          seen.set(l.anchor, suburb);
        }
      }
    }
    expect(collisions, collisions.join("\n")).toEqual([]);
  });
});
