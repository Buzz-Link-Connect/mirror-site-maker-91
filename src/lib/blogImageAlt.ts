// The one place that defines alt text for the six shared blog featured
// pictures. Posts store the finished text in blog_posts.og_image_alt; build it
// with blogImageAlt() when adding a batch so every post using the same picture
// gets the same description.
export const BLOG_IMAGE_DESCRIPTIONS: Record<string, string> = {
  "blog-emergency-correct-logo.webp":
    "Plumber shutting off a water isolation valve under a kitchen sink during an emergency call-out",
  "blog-hot-water-correct-logo.webp":
    "Plumber inspecting a hot water system on the outside wall of a brick home",
  "blog-blocked-drains-correct-logo.webp":
    "Plumber clearing a blocked stormwater drain outside a suburban home",
  "blog-gas-correct-logo.webp":
    "Gas fitter checking a gas cooktop connection with a leak detector in a kitchen",
  "blog-taps-and-toilets-correct-logo.webp":
    "Plumber repairing a dripping bathroom tap with a spanner",
  "blog-plumber-cost-correct-logo.webp":
    "Plumber going through a written quote with a homeowner outside their home",
};

/**
 * Alt text for a post's featured picture: "<description> - J.O. Plumbing, <Suburb>",
 * or "<description> - J.O. Plumbing" when the post is not about one suburb.
 * Returns null when the picture is not one of the six shared ones.
 */
export function blogImageAlt(imageUrl: string, suburb?: string | null): string | null {
  const file = imageUrl.split("/").pop() ?? "";
  const description = BLOG_IMAGE_DESCRIPTIONS[file];
  if (!description) return null;
  return suburb ? `${description} - J.O. Plumbing, ${suburb}` : `${description} - J.O. Plumbing`;
}
