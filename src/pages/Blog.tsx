import { useEffect, useMemo, useState } from "react";
import { Link } from "@/lib/router-compat";
import {
  ArrowRight, BookOpen, Calendar, Filter as FilterIcon, HelpCircle,
  Phone, Search, Sparkles, Wrench, X, DollarSign,
} from "lucide-react";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { supabase } from "@/integrations/supabase/client";
import { SITE } from "@/lib/site";
import logo from "@/assets/logo.webp";
import { TIPS_BLOG_URL, TIPS_BLOG_TITLE, TIPS_BLOG_SUMMARY } from "@/lib/plumbingTips";
import {
  LC_AUDIENCES, LC_FAQS, LC_PAGES, LC_TOPICS, LC_TYPES, START_HERE_IDS,
  type LCAudience, type LCTopic, type LCType,
} from "@/lib/learningCentre";

// Fallback static posts (kept so the hub never looks empty before the AI publishes its first one)
import { POSTS } from "@/lib/blogPosts";
export { POSTS };

type DbPost = { slug: string; title: string; excerpt: string; category: string; published_at: string; og_image: string | null; og_image_alt: string | null };

type LCItem = {
  id: string;
  title: string;
  description: string;
  href: string;
  topic: LCTopic;
  type: LCType;
  audiences: LCAudience[];
  date?: string;
  answer?: string;
  keywords: string;
  image?: string | null;
  imageAlt?: string | null;
};

const TYPE_ICON: Record<LCType, typeof BookOpen> = {
  Article: BookOpen,
  "Service guide": Wrench,
  Pricing: DollarSign,
  FAQ: HelpCircle,
};

const TYPE_TONE: Record<LCType, string> = {
  Article: "bg-accent/10 text-accent border-accent/30",
  "Service guide": "bg-primary/10 text-primary border-primary/30",
  Pricing: "bg-secondary text-primary border-border",
  FAQ: "bg-muted text-foreground border-border",
};

// Map a blog category to the hub taxonomy
const topicForCategory = (c: string): LCTopic => {
  const k = (c || "").toLowerCase();
  if (k.includes("emergency")) return "Emergency & Urgent";
  if (k.includes("drain")) return "Blocked Drains";
  if (k.includes("leak") || k.includes("pipe") || k.includes("tap") || k.includes("toilet")) return "Leaks & Burst Pipes";
  if (k.includes("gas") || k.includes("hot water")) return "Gas & Hot Water";
  if (k.includes("cost") || k.includes("pric")) return "Cost & Pricing";
  return "Choosing a Plumber";
};

const Blog = () => {
  const [dbPosts, setDbPosts] = useState<DbPost[]>([]);
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<LCTopic | "All">("All");
  const [type, setType] = useState<LCType | "All">("All");
  const [audience, setAudience] = useState<LCAudience | "All">("All");

  useEffect(() => {
    supabase
      .from("blog_posts")
      .select("slug,title,excerpt,category,published_at,og_image,og_image_alt")
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .then(({ data }) => setDbPosts(data ?? []));
  }, []);

  const items = useMemo<LCItem[]>(() => {
    const posts = [
      ...dbPosts.map((p) => ({ ...p, date: p.published_at })),
      ...POSTS.filter((s) => !dbPosts.some((d) => d.slug === s.slug)).map((p) => ({ ...p, og_image: null, og_image_alt: null })),
    ];
    const list: LCItem[] = [];

    for (const p of posts) {
      list.push({
        id: `blog:${p.slug}`,
        title: p.title,
        description: p.excerpt,
        href: `/blog/${p.slug}`,
        topic: topicForCategory(p.category),
        type: "Article",
        audiences: ["Homeowners", "Renters"],
        date: p.date,
        keywords: `${p.title} ${p.excerpt} ${p.category}`.toLowerCase(),
        image: p.og_image,
        imageAlt: p.og_image_alt,
      });
    }
    for (const e of LC_PAGES) {
      list.push({
        id: `page:${e.id}`,
        title: e.title,
        description: e.description,
        href: e.href,
        ...e.tags,
        keywords: `${e.title} ${e.description} ${e.tags.topic}`.toLowerCase(),
      });
    }
    for (const f of LC_FAQS) {
      list.push({
        id: `faq:${f.q}`,
        title: f.q,
        description: f.a.length > 200 ? `${f.a.slice(0, 197)}…` : f.a,
        answer: f.a,
        href: "",
        ...f.tags,
        keywords: `${f.q} ${f.a}`.toLowerCase(),
      });
    }
    return list;
  }, [dbPosts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (topic !== "All" && it.topic !== topic) return false;
      if (type !== "All" && it.type !== type) return false;
      if (audience !== "All" && !it.audiences.includes(audience)) return false;
      return !q || it.keywords.includes(q);
    });
  }, [items, query, topic, type, audience]);

  const startHere = useMemo(
    () => START_HERE_IDS.map((id) => items.find((it) => it.id === `page:${id}`)).filter(Boolean) as LCItem[],
    [items],
  );

  const anyFilterActive = topic !== "All" || type !== "All" || audience !== "All" || query.trim() !== "";
  const resetAll = () => { setQuery(""); setTopic("All"); setType("All"); setAudience("All"); };

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Learning Centre | ${SITE.name}`,
    description: "Plumbing guides, pricing and straight answers from licensed Melbourne plumbers.",
    url: `${SITE.url}/learning-centre`,
    hasPart: items.slice(0, 40).map((it) => ({
      "@type": it.type === "FAQ" ? "Question" : "Article",
      headline: it.title,
      description: it.description,
      ...(it.href ? { url: `${SITE.url}${it.href}` } : {}),
    })),
  };

  const FacetGroup = ({
    label, options, active, onChange,
  }: { label: string; options: string[]; active: string; onChange: (v: string) => void }) => (
    <div>
      <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
      <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={`rounded-md px-3 py-1.5 text-sm text-left transition-colors ${
              active === o ? "bg-accent text-accent-foreground font-semibold" : "text-foreground hover:bg-secondary"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );

  const FiltersInner = () => (
    <div className="space-y-6">
      <FacetGroup label="Topic" options={["All", ...LC_TOPICS]} active={topic} onChange={(v) => setTopic(v as LCTopic | "All")} />
      <FacetGroup label="Content type" options={["All", ...LC_TYPES]} active={type} onChange={(v) => setType(v as LCType | "All")} />
      <FacetGroup label="Audience" options={["All", ...LC_AUDIENCES]} active={audience} onChange={(v) => setAudience(v as LCAudience | "All")} />

      {anyFilterActive && (
        <Button variant="outline" size="sm" className="w-full" onClick={resetAll}>
          <X className="mr-1 h-4 w-4" /> Clear all filters
        </Button>
      )}
    </div>
  );

  const Card = ({ it }: { it: LCItem }) => {
    const Icon = TYPE_ICON[it.type];
    const body = (
      <>
        <div className="flex items-center gap-2 mb-3">
          <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${TYPE_TONE[it.type]}`}>
            <Icon className="h-3 w-3" /> {it.type}
          </span>
          <span className="text-[11px] text-muted-foreground">{it.topic}</span>
        </div>
        <h3 className="text-lg mb-2 group-hover:text-accent transition-colors">{it.title}</h3>
        <p className="text-sm text-muted-foreground">{it.description}</p>
      </>
    );

    if (it.type === "FAQ") {
      return (
        <details className="group bg-card border border-border rounded-xl p-6 open:border-accent">
          <summary className="cursor-pointer list-none">{body}</summary>
          <p className="mt-4 pt-4 border-t border-border text-sm text-muted-foreground leading-relaxed">{it.answer}</p>
        </details>
      );
    }
    return (
      <Link to={it.href} className="group bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] hover:border-accent transition-all flex flex-col">
        {it.id.startsWith("blog:") && (
          <div className="relative aspect-video shrink-0 -mx-6 -mt-6 mb-6 overflow-hidden rounded-t-xl bg-blog-image-fallback flex items-center justify-center">
            <img src={logo} alt="J.O. Plumbing logo" width={260} height={110} loading="lazy" className="w-3/5 max-w-64 h-auto object-contain" />
            {it.image && (
              <img
                src={it.image}
                alt={it.imageAlt || it.title}
                loading="lazy"
                width={1200}
                height={675}
                className="absolute inset-0 h-full w-full object-cover"
                onError={(event) => { event.currentTarget.hidden = true; }}
              />
            )}
          </div>
        )}
        {body}
        <span className="mt-4 text-accent text-sm font-semibold inline-flex items-center gap-1">
          {it.date && (
            <span className="mr-2 inline-flex items-center gap-1 text-muted-foreground font-normal">
              <Calendar className="h-3 w-3" />
              {new Date(it.date).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}
            </span>
          )}
          Read <ArrowRight className="h-3 w-3" />
        </span>
      </Link>
    );
  };

  return (
    <>
      <Seo
        title="Plumbing Guides & Costs | Learning Centre | J.O. Plumbing"
        description="Everything Melbourne homeowners, renters and property managers need before booking a plumber — costs, emergency steps, drain guides and straight answers."
        path="/learning-centre"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* HERO */}
      <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
        <div className="container-prose py-20 md:py-28">
          <span className="inline-flex items-center gap-1 rounded-full bg-accent/20 border border-accent/40 px-3 py-1 text-xs font-semibold">
            <BookOpen className="h-3.5 w-3.5" /> Learning Centre
          </span>
          <h1 className="mt-4 text-primary-foreground max-w-3xl">Everything you need to know before you call a plumber</h1>
          <p className="mt-5 max-w-2xl text-lg text-primary-foreground/85">
            Straight answers on call-out fees, emergencies, blocked drains and gas — from licensed plumbers in Melbourne's eastern suburbs.
          </p>
          <div className="mt-8 max-w-2xl">
            <label htmlFor="lc-search" className="sr-only">Search the Learning Centre</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                id="lc-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search a question, e.g. "how much is a call-out fee"'
                className="h-14 pl-12 pr-4 text-base bg-background text-foreground"
              />
            </div>
            <p className="mt-3 text-sm text-primary-foreground/90">
              <Sparkles className="mr-1 inline h-3.5 w-3.5" />
              {filtered.length} of {items.length} results{query && <> for <span className="font-semibold">"{query}"</span></>}
            </p>
          </div>
        </div>
      </section>

      {/* START HERE */}
      {!anyFilterActive && startHere.length > 0 && (
        <section className="border-b border-border bg-secondary/40 py-14">
          <div className="container-prose">
            <p className="eyebrow text-accent">Start here</p>
            <h2 className="mt-1 text-2xl md:text-3xl">The questions almost every customer asks first</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {startHere.map((it) => (
                <Link key={it.id} to={it.href} className="group bg-card border border-border rounded-xl p-5 hover:border-accent hover:shadow-[var(--shadow-card)] transition-all">
                  <h3 className="text-base mb-2 group-hover:text-accent transition-colors">{it.title}</h3>
                  <p className="text-sm text-muted-foreground">{it.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PLUMBING TIPS BLOG */}
      <section className="border-b border-border py-14">
        <div className="container-prose flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="eyebrow text-accent">More reading</p>
            <h2 className="mt-1 text-2xl md:text-3xl">{TIPS_BLOG_TITLE}</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">{TIPS_BLOG_SUMMARY}</p>
          </div>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 shrink-0">
            <a href={TIPS_BLOG_URL}>Visit the Plumbing Tips blog <ArrowRight className="ml-2 h-4 w-4" /></a>
          </Button>
        </div>
      </section>

      {/* HUB BODY */}
      <section className="section">
        <div className="container-prose">
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <p className="text-sm text-muted-foreground">
              Showing {filtered.length} {filtered.length === 1 ? "result" : "results"}
            </p>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm"><FilterIcon className="mr-2 h-4 w-4" /> Filters</Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[85vw] max-w-sm overflow-y-auto">
                <SheetHeader><SheetTitle>Filter the Learning Centre</SheetTitle></SheetHeader>
                <div className="mt-6"><FiltersInner /></div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
            <aside className="hidden lg:block">
              <div className="sticky top-28"><FiltersInner /></div>
            </aside>
            <div>
              {filtered.length === 0 ? (
                <div className="bg-card border border-border rounded-xl p-10 text-center">
                  <h2 className="text-2xl">No matches yet</h2>
                  <p className="mt-2 text-muted-foreground">
                    Try a broader keyword, or call us on{" "}
                    <a href={`tel:${SITE.phone}`} className="font-semibold text-accent hover:underline">{SITE.phoneDisplay}</a>{" "}
                    and we'll answer directly.
                  </p>
                  <Button className="mt-6" onClick={resetAll}>Reset search</Button>
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2">
                  {filtered.map((it) => <Card key={it.id} it={it} />)}
                </div>
              )}
              <div className="mt-10 rounded-xl border border-border bg-secondary/50 p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                <p className="text-sm text-muted-foreground max-w-md">
                  Can't find your answer? Talk to a licensed plumber — no obligation, honest advice.
                </p>
                <Button asChild className="bg-accent hover:bg-accent/90">
                  <a href={`tel:${SITE.phone}`}><Phone className="mr-2 h-4 w-4" />{SITE.phoneDisplay}</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
};

export default Blog;
