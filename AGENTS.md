# Project rules

- JSON-LD: one business node (`#business`, Plumber + LocalBusiness) is emitted only from `src/routes/__root.tsx`; pages reference it by `@id`. Why: duplicate business/Organization nodes caused Search Console errors.
- AggregateRating and Review markup go only on pages that visibly show those reviews (via `visibleReviewsGraph` in `src/lib/seo.ts`), never on the business node. Why: review markup must match on-page content.
- Blog posts emit Article + BreadcrumbList through `articleSchema`/`breadcrumbSchema`; service and suburb pages emit BreadcrumbList. Why: keeps structured data consistent across page types.
- Titles and meta descriptions are never truncated in code; pick a template that fits or store a shorter value (blog: `meta_title`/`meta_description` rows). Why: cut-off text reads badly in search results.
- Unknown URLs must end in `notFound()` (real 404), except unknown `/blog/{slug}`, which 301s to `/learning-centre`. Why: avoids soft 404s while keeping old backlink value.
- The south-east suburb name list (`SE_SUBURBS`, `SE_REGION`) is defined once in `src/lib/site.ts`; the business `areaServed`, footer and area lists all read it. Why: one edit keeps every suburb list and the structured data in step.
- South-east suburbs live in `src/lib/southEastSuburbs.ts` and render through `SouthEastSuburbPage`, separate from `SUBURBS`/`SUBURB_META`. Why: adding them to `SUBURBS` would change existing suburb pages and blog link rotation.
- Sitemap `<lastmod>` comes only from the page-specific `LASTMOD` map in `scripts/generate-sitemap.mjs`, never the build date. Why: build-date lastmod is meaningless to crawlers.
- The site carries no links to the Plumbing Tips blog (plumbertips subdomain); its helper and component were removed. Why: the owner retired that address.
- Blog post `content` is either markdown or HTML (starts with `<`); `renderBlogContent` in `src/lib/blogContent.ts` parses markdown with marked and passes imported HTML through with styling classes only. Article featured images use `og_image` + `og_image_alt`; list cards use `og_image` with supplied alt or the title, falling back to the existing logo. Why: legacy markdown needs proper formatting while imported HTML and the post template remain unchanged.
- Alt text for the six shared blog featured pictures is defined only in `src/lib/blogImageAlt.ts`; build `og_image_alt` with `blogImageAlt(image, suburb)` when adding posts. Why: alt text must describe the picture, consistently, not summarise the post.
- Estimate job price ranges live only in `src/lib/pricing.ts` (`COMMON`); the pricing page and suburb pages read it. Why: one figure per job, so pages never show different prices.
- Analytics events go through `window.dataLayer` (`src/lib/analytics.ts`) to GTM only; no direct gtag.js / GA4 config tag in code. Why: a second direct GA4 tag double-counted traffic.
- Search Atlas (OTTO) scripts and its robots.txt block were removed at the owner's request; never re-add them. Why: the owner does not want Search Atlas on the site.
