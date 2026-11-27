import { getRouteApi } from "@tanstack/react-router";
import { Link } from "@/lib/router-compat";
import { Calendar, ChevronRight } from "lucide-react";
import { Seo } from "@/components/Seo";
import { articleSchema, breadcrumbSchema } from "@/lib/seo";
import { CtaBand } from "@/components/CtaBand";
import { BlogServiceCallout, BlogSuburbLinks } from "@/components/BlogInternalLinks";
import type { POSTS } from "./Blog";

export const STATIC_SEO: Record<string, { title: string; description: string }> = {
  "blocked-drains-melbourne": { title: "Blocked Drains Melbourne: 4 Common Causes | J.O. Plumbing", description: "Tree roots, wipes, fat and hair cause most blocked drains in Melbourne's east. Learn the warning signs and when to call a plumber." },
  "hot-water-system-buying-guide": { title: "Hot Water System Buying Guide Melbourne | J.O. Plumbing", description: "Gas, electric, heat pump or solar? Compare install costs, running costs and VEU rebates for Melbourne homes in 2026." },
  "burst-pipe-emergency-checklist": { title: "Burst Pipe Emergency Checklist: 4 Steps | J.O. Plumbing", description: "Burst pipe? Turn off the mains, cut the power, drain the taps and protect your belongings. Then call our 24/7 Melbourne plumbers." },
  "leak-detection-warning-signs": { title: "Hidden Water Leak: 5 Warning Signs | J.O. Plumbing", description: "Higher water bills, damp walls or warm floor spots? Five signs of a hidden leak, and how non-invasive leak detection finds it." },
};

export const STATIC_CONTENT: Record<string, string[]> = {
  "blocked-drains-melbourne": [
    "Blocked drains are by far the most common call-out we get across Melbourne's eastern suburbs, and four issues cause the vast majority of them.",
    "Tree roots are number one. Older clay and earthenware pipes around Melbourne crack with age, and roots find the moisture inside. CCTV inspection is the only way to know for sure.",
    "Wet wipes are a close second — even the 'flushable' ones don't break down like toilet paper. They tangle with hair and fat to form solid masses.",
    "Cooking fats and oils harden inside cool drain pipes and slowly choke the pipe diameter. Wiping pans with paper towel before washing makes a huge difference.",
    "Hair, especially in shower drains, is the silent fourth culprit. A simple $5 hair catcher can save you hundreds in plumbing call-outs.",
    "Early warning signs: gurgling sounds, slow draining, sewer smells outside, or multiple fixtures backing up at once. Act on the first sign — it's always cheaper than waiting.",
  ],
  "hot-water-system-buying-guide": [
    "Hot water is the second-biggest energy user in most Melbourne homes. The system you choose makes a real difference for the next 10–15 years.",
    "Gas storage is the most common — relatively cheap to install (estimate $1,575–$3,675 supplied & fitted, VIC market average), reasonable running costs, lasts ~10 years.",
    "Electric storage is the cheapest to install (estimate $1,250–$3,150) but the most expensive to run unless you have solar PV.",
    "Heat pumps cost more upfront (estimate $3,150–$6,300, VIC average) but slash electricity use by 60–70% — eligible for VEU rebates that make them very competitive.",
    "Solar hot water has the best long-term economics if your roof faces north and you've got 4+ people in the home.",
    "Our honest take: for most Melbourne homeowners, a heat pump with the VEU rebate is the smart 2026 choice.",
  ],
  "burst-pipe-emergency-checklist": [
    "A burst pipe can flood a home with thousands of litres in under an hour. While you wait for us, do these four things in order.",
    "1. Turn off the water at the mains. The mains tap is usually at the front of the property near the water meter.",
    "2. Turn off the electricity at the switchboard if water is anywhere near power outlets, lights or appliances.",
    "3. Open all taps to drain remaining pressure from the system — this stops the burst pipe pumping more water.",
    "4. Move valuables, take photos for insurance, and put down towels to slow the spread.",
    "Then call us. We respond to burst pipes 24/7 across Melbourne's eastern suburbs, usually within the hour.",
  ],
  "leak-detection-warning-signs": [
    "Hidden leaks are the worst kind — they damage your home for weeks before you notice. Watch for these five signs.",
    "1. Water bill suddenly higher than usual with no obvious change in use.",
    "2. The sound of running water when nothing is on.",
    "3. Damp patches, peeling paint or mould on walls or ceilings.",
    "4. Warm spots on the floor (a hot water pipe leaking under the slab).",
    "5. Lush, green patches on the lawn while the rest is dry.",
    "Modern leak detection is non-invasive — we use thermal cameras and acoustic listening gear so we don't have to smash walls or dig up floors to find the source.",
  ],
};

export type LoadedPost =
  | { kind: "db"; post: DbPost }
  | { kind: "static"; post: (typeof POSTS)[number]; paragraphs: string[]; seo: { title: string; description: string } };

const routeApi = getRouteApi("/blog/$slug");

type DbPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  published_at: string;
  meta_title: string | null;
  meta_description: string | null;
  og_title: string | null;
  og_description: string | null;
  og_image: string | null;
  og_image_alt: string | null;
  canonical_url: string | null;
  keywords: string[] | null;
  schema_jsonld: Record<string, unknown> | null;
};

// Posts stored as HTML (h2, h3, p, ul, li only) are used as written; the
// classes below only give them the same look as markdown posts.
function styleHtml(html: string) {
  return html
    .replace(/<h2>/g, '<h2 class="text-2xl font-bold mt-8 mb-3">')
    .replace(/<h3>/g, '<h3 class="text-xl font-bold mt-6 mb-2">')
    .replace(/<ul>/g, '<ul class="list-disc pl-6 space-y-1 my-4">');
}

// Lightweight markdown → HTML for headings, bold, lists, paragraphs
function renderMarkdown(md: string) {
  if (md.trimStart().startsWith("<")) return styleHtml(md);
  const lines = md.split("\n");
  const out: string[] = [];
  let inList = false;
  const flushList = () => { if (inList) { out.push("</ul>"); inList = false; } };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) { flushList(); continue; }
    if (line.startsWith("## ")) { flushList(); out.push(`<h2 class="text-2xl font-bold mt-8 mb-3">${line.slice(3)}</h2>`); continue; }
    if (line.startsWith("# ")) { flushList(); out.push(`<h2 class="text-2xl font-bold mt-8 mb-3">${line.slice(2)}</h2>`); continue; }
    if (line.startsWith("- ") || line.startsWith("* ")) {
      if (!inList) { out.push('<ul class="list-disc pl-6 space-y-1 my-4">'); inList = true; }
      out.push(`<li>${line.slice(2).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</li>`);
      continue;
    }
    flushList();
    out.push(`<p>${line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</p>`);
  }
  flushList();
  return out.join("\n");
}

// Split rendered HTML after the second paragraph so a callout can sit between.
function splitAfterTwoParagraphs(html: string): [string, string] {
  let idx = -1;
  for (let n = 0; n < 2; n++) {
    const next = html.indexOf("</p>", idx + 1);
    if (next === -1) return [html, ""];
    idx = next + 3;
  }
  return [html.slice(0, idx + 1), html.slice(idx + 1)];
}

const BlogPost = () => {
  const data = routeApi.useLoaderData() as LoadedPost;
  const dbPost = data.kind === "db" ? data.post : null;

  if (dbPost) {
    const seoTitle = dbPost.meta_title || `${dbPost.title} | J.O. Plumbing`;
    const seoDesc = dbPost.meta_description || dbPost.excerpt;
    const stored = dbPost.schema_jsonld as Record<string, unknown> | null;
    const base = stored && stored["@type"] === "Article" ? stored : {};
    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        articleSchema(
          {
            slug: dbPost.slug,
            headline: dbPost.title,
            description: seoDesc,
            datePublished: dbPost.published_at,
            ...(typeof base["dateModified"] === "string" ? { dateModified: base["dateModified"] } : {}),
            image: dbPost.og_image,
          },
          base,
        ),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Learning Centre", path: "/learning-centre" },
          { name: dbPost.title, path: `/blog/${dbPost.slug}` },
        ]),
      ],
    };
    return (
      <>
        <Seo
          title={seoTitle}
          description={seoDesc}
          path={`/blog/${dbPost.slug}`}
          ogTitle={dbPost.og_title || dbPost.title}
          ogDescription={dbPost.og_description || seoDesc}
          ogImage={dbPost.og_image || undefined}
          canonical={dbPost.canonical_url || undefined}
          keywords={dbPost.keywords || undefined}
          jsonLd={jsonLd}
        />
        <section className="bg-secondary border-b border-border">
          <div className="container-prose py-4 text-sm text-muted-foreground flex items-center gap-1">
            <Link to="/" className="hover:text-accent">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/learning-centre" className="hover:text-accent">Learning Centre</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-primary font-medium truncate">{dbPost.title}</span>
          </div>
        </section>
        <article className="section">
          <div className="container-prose max-w-3xl">
            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
              <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent font-semibold">{dbPost.category}</span>
              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(dbPost.published_at).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" })}</span>
            </div>
            <h1 className="mb-6">{dbPost.title}</h1>
            {dbPost.og_image && dbPost.og_image_alt && (
              <img
                src={dbPost.og_image}
                alt={dbPost.og_image_alt}
                width={1200}
                height={670}
                fetchPriority="high"
                className="w-full h-auto rounded-xl mb-8"
              />
            )}
            {(() => {
              const [first, rest] = splitAfterTwoParagraphs(renderMarkdown(dbPost.content));
              return (
                <>
                  <div className="prose-content space-y-4 text-lg text-foreground/90 leading-relaxed" dangerouslySetInnerHTML={{ __html: first }} />
                  <BlogServiceCallout slug={dbPost.slug} category={dbPost.category} />
                  {rest && <div className="prose-content space-y-4 text-lg text-foreground/90 leading-relaxed" dangerouslySetInnerHTML={{ __html: rest }} />}
                </>
              );
            })()}
            <BlogSuburbLinks slug={dbPost.slug} />
          </div>
        </article>
        <CtaBand />
      </>
    );
  }

  // Fallback: static post
  if (data.kind !== "static") return null;
  const { post, paragraphs } = data;

  return (
    <>
      <Seo
        title={data.seo.title}
        description={data.seo.description}
        path={`/blog/${post.slug}`}
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            articleSchema({
              slug: post.slug,
              headline: post.title,
              description: data.seo.description,
              datePublished: post.date,
            }),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Learning Centre", path: "/learning-centre" },
              { name: post.title, path: `/blog/${post.slug}` },
            ]),
          ],
        }}
      />
      <section className="bg-secondary border-b border-border">
        <div className="container-prose py-4 text-sm text-muted-foreground flex items-center gap-1">
          <Link to="/" className="hover:text-accent">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/learning-centre" className="hover:text-accent">Learning Centre</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-primary font-medium truncate">{post.title}</span>
        </div>
      </section>
      <article className="section">
        <div className="container-prose max-w-3xl">
          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
            <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent font-semibold">{post.category}</span>
            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(post.date).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" })}</span>
          </div>
          <h1 className="mb-6">{post.title}</h1>
          <div className="prose-content space-y-4 text-lg text-foreground/90 leading-relaxed">
            {paragraphs.slice(0, 2).map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <BlogServiceCallout slug={post.slug} category={post.category} />
          {paragraphs.length > 2 && (
            <div className="prose-content space-y-4 text-lg text-foreground/90 leading-relaxed">
              {paragraphs.slice(2).map((p, i) => <p key={i}>{p}</p>)}
            </div>
          )}
          <BlogSuburbLinks slug={post.slug} />
        </div>
      </article>
      <CtaBand />
    </>
  );
};

export default BlogPost;
