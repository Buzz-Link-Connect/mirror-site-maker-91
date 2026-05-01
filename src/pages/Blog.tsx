import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, ArrowRight } from "lucide-react";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { supabase } from "@/integrations/supabase/client";

// Fallback static posts (kept so the blog never looks empty before the AI publishes its first one)
export const POSTS = [
  {
    slug: "blocked-drains-melbourne",
    title: "Why drains keep blocking in Melbourne homes (and how to stop it)",
    excerpt: "Tree roots, wipes, hair and grease are the four big culprits. Here's how to spot the early warning signs before you're calling a plumber at midnight.",
    date: "2026-04-12",
    category: "Drains",
  },
  {
    slug: "hot-water-system-buying-guide",
    title: "Gas, electric, solar or heat pump? Choosing a hot water system in 2026",
    excerpt: "We break down the real running costs, upfront price and lifespan of each hot water system so you can make a confident decision.",
    date: "2026-03-28",
    category: "Hot water",
  },
  {
    slug: "burst-pipe-emergency-checklist",
    title: "Burst pipe? Do these 4 things before the plumber arrives",
    excerpt: "A burst pipe can ruin a home in minutes. Here's the exact emergency checklist to limit the damage while you wait.",
    date: "2026-03-10",
    category: "Emergency",
  },
  {
    slug: "leak-detection-warning-signs",
    title: "5 signs you've got a hidden water leak",
    excerpt: "From mystery water bills to warm spots on the floor — the silent leaks that quietly cost homeowners thousands.",
    date: "2026-02-22",
    category: "Leaks",
  },
];

type DbPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  published_at: string;
};

const Blog = () => {
  const [dbPosts, setDbPosts] = useState<DbPost[]>([]);

  useEffect(() => {
    supabase
      .from("blog_posts")
      .select("slug,title,excerpt,category,published_at")
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .then(({ data }) => setDbPosts(data ?? []));
  }, []);

  const merged = [
    ...dbPosts.map((p) => ({ ...p, date: p.published_at })),
    ...POSTS.filter((s) => !dbPosts.some((d) => d.slug === s.slug)),
  ];

  return (
    <>
      <Seo
        title="Plumbing Tips & Advice | JO Plumbing Learning Centre"
        description="Practical plumbing advice from licensed Melbourne plumbers — how to spot leaks, choose hot water systems, prevent blocked drains and more."
        path="/blog"
      />
      <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
        <div className="container-prose py-20 md:py-28">
          <p className="eyebrow text-accent">Learning centre</p>
          <h1 className="text-primary-foreground max-w-3xl mb-4">Plumbing tips & advice</h1>
          <p className="text-lg text-primary-foreground/85 max-w-2xl">Honest advice from licensed plumbers — fresh posts every Monday and Friday.</p>
        </div>
      </section>
      <section className="section">
        <div className="container-prose grid md:grid-cols-2 gap-6">
          {merged.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="group bg-card border border-border rounded-xl p-7 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] hover:border-accent transition-all">
              <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent font-semibold">{p.category}</span>
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(p.date).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" })}</span>
              </div>
              <h2 className="text-xl mb-3 group-hover:text-accent transition-colors">{p.title}</h2>
              <p className="text-muted-foreground mb-4">{p.excerpt}</p>
              <span className="text-accent text-sm font-semibold inline-flex items-center gap-1">Read article <ArrowRight className="h-3 w-3" /></span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
};

export default Blog;
