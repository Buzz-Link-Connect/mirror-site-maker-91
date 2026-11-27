# Project rules

- JSON-LD: one business node (`#business`, Plumber + LocalBusiness) is emitted only from `src/routes/__root.tsx`; pages reference it by `@id`. Why: duplicate business/Organization nodes caused Search Console errors.
- AggregateRating and Review markup go only on pages that visibly show those reviews (via `visibleReviewsGraph` in `src/lib/seo.ts`), never on the business node. Why: review markup must match on-page content.
- Blog posts emit Article + BreadcrumbList through `articleSchema`/`breadcrumbSchema`; service and suburb pages emit BreadcrumbList. Why: keeps structured data consistent across page types.
- Titles and meta descriptions are never truncated in code; pick a template that fits or store a shorter value (blog: `meta_title`/`meta_description` rows). Why: cut-off text reads badly in search results.
- Unknown URLs must end in `notFound()` (real 404), except unknown `/blog/{slug}`, which 301s to `/learning-centre`. Why: avoids soft 404s while keeping old backlink value.
- South-east suburbs live in `src/lib/southEastSuburbs.ts` and render through `SouthEastSuburbPage`, separate from `SUBURBS`/`SUBURB_META`. Why: adding them to `SUBURBS` would change existing suburb pages and blog link rotation.
- Sitemap `<lastmod>` comes only from the page-specific `LASTMOD` map in `scripts/generate-sitemap.mjs`, never the build date. Why: build-date lastmod is meaningless to crawlers.
- Every link to the Plumbing Tips blog (plumbertips subdomain) is built from `src/lib/plumbingTips.ts` and rendered by `src/components/PlumbingTipsLinks.tsx` as a plain same-tab `<a>` with no `rel`/`target`. Why: exact article addresses get swapped in from one place, and the links must pass SEO value.
- Blog post `content` is either markdown or HTML (starts with `<`); `renderBlogContent` in `src/lib/blogContent.ts` parses markdown with marked and passes imported HTML through with styling classes only. Article featured images use `og_image` + `og_image_alt`; list cards use `og_image` with supplied alt or the title, falling back to the existing logo. Why: legacy markdown needs proper formatting while imported HTML and the post template remain unchanged.
