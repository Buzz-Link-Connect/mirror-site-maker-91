import { SITE } from "./site";

export type PageHeadOptions = {
  title: string;
  description: string;
  /** Path beginning with "/" — used for canonical + og:url. */
  path: string;
  keywords?: string[];
  robots?: string;
  ogImage?: string;
  ogType?: string;
  canonical?: string;
};

/**
 * Builds the server-rendered head payload for a route.
 * Returns the shape TanStack Router's `head()` expects.
 *
 * Title, description, canonical, OG and Twitter tags are emitted in the
 * SSR HTML so crawlers (Google, Bing, ChatGPT, Perplexity) read them without
 * executing JavaScript. Page-level JSON-LD stays with the page component.
 */
export function pageHead({
  title,
  description,
  path,
  keywords,
  robots,
  ogImage,
  ogType,
  canonical,
}: PageHeadOptions) {
  const url = canonical ?? `${SITE.url}${path}`;
  const image = ogImage;

  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    { name: "robots", content: robots ?? "index, follow" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: ogType ?? "website" },
    { property: "og:site_name", content: SITE.shortName },
    { property: "og:locale", content: "en_AU" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];

  if (keywords?.length) meta.push({ name: "keywords", content: keywords.join(", ") });
  if (image) {
    meta.push({ property: "og:image", content: image });
    meta.push({ property: "og:image:alt", content: title });
    meta.push({ name: "twitter:image", content: image });
  }

  return {
    meta,
    links: [{ rel: "canonical", href: url }],
  };
}
