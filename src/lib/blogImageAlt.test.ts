import { describe, expect, it } from "vitest";
import { blogImageAlt } from "./blogImageAlt";

const base = "https://joplumbing.com.au/__l5e/assets-v1/x/";

describe("blogImageAlt", () => {
  it("adds the suburb after the picture description", () => {
    expect(blogImageAlt(`${base}blog-plumber-cost-correct-logo.webp`, "Chadstone")).toBe(
      "Plumber going through a written quote with a homeowner outside their home - J.O. Plumbing, Chadstone",
    );
  });

  it("ends with the business name when the post is not about one suburb", () => {
    expect(blogImageAlt(`${base}blog-emergency-correct-logo.webp`)).toBe(
      "Plumber shutting off a water isolation valve under a kitchen sink during an emergency call-out - J.O. Plumbing",
    );
  });

  it("returns null for a picture that is not one of the six", () => {
    expect(blogImageAlt(`${base}something-else.webp`, "Berwick")).toBeNull();
  });
});
