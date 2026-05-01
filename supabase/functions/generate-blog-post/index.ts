import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
    const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    const supabase = createClient(SUPABASE_URL, SERVICE_KEY);

    // Pick the next unused topic (by position, then created_at). If all used, recycle oldest used.
    let { data: topic } = await supabase
      .from("blog_topics")
      .select("*")
      .is("used_at", null)
      .order("position", { ascending: true })
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();

    if (!topic) {
      const { data: recycled } = await supabase
        .from("blog_topics")
        .select("*")
        .order("used_at", { ascending: true })
        .limit(1)
        .maybeSingle();
      topic = recycled;
    }

    if (!topic) {
      return new Response(JSON.stringify({ error: "No topics available. Add topics first." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const systemPrompt = `You are a senior content writer for JO Plumbing, a licensed Melbourne (Victoria, Australia) plumbing business.
You write every article using Marcus Sheridan's ENDLESS CUSTOMER framework (formerly "They Ask, You Answer"). Apply ALL FOUR pillars to every post:

1. SAY WHAT OTHERS WON'T — Answer the Big 5 buyer questions directly and transparently:
   • Cost & Pricing (publish real ranges, never dodge)
   • Problems & Negatives (honest about downsides, what can go wrong)
   • Comparisons (us vs them, option A vs option B)
   • Reviews & Best-of (honest reviews of methods, brands, approaches)
   • Best in Class (what makes a "best" plumber/product)

2. SHOW YOU'RE HUMAN — Write in plain English, first-person plural ("we"), reference real Melbourne suburbs/scenarios, suggest where a photo or short video would help, never marketing-speak.

3. SEARCH-FRIENDLY (E-E-A-T) — Demonstrate Experience (real on-the-job examples), Expertise (licensed Type A gasfitter / VBA registered language where relevant), Authoritativeness (cite VBA, Victorian compliance), Trustworthiness (caveats, when NOT to DIY, when to call a pro).

4. AI-FRIENDLY ANSWERS — Lead each section with a direct answer in 1-2 sentences before expanding. Use clear ## H2 subheadings phrased as questions where possible. Include a FAQ section at the end with short, direct answers.

CONSTRAINTS:
- Australian English spelling.
- All pricing is described as a 2026 ESTIMATE based on Victorian metro plumbing averages, always presented as a range, always with the caveat that a written fixed quote is given on site.
- 1200-1700 words.
- Structure: short intro (why this matters) → direct answer → detail sections with ## H2s → FAQ (3-5 Qs) → call-to-action paragraph.
- Mention Melbourne / Victoria / VBA where relevant.
- No fluff, no upselling, no fabricated stats.

Return STRICT JSON only with keys: title, excerpt, category, content_markdown, meta_title, meta_description, og_title, og_description, keywords.
- title: <=80 chars, specific, ideally phrased as the buyer's actual question.
- excerpt: 1-2 sentence summary, <=180 chars.
- category: one of "Cost", "Problems", "Comparisons", "Reviews", "Best in class".
- content_markdown: the full article using ## and ### headings, short paragraphs, bullet lists, bold for key numbers.
- meta_title: SEO title <=60 chars, includes primary keyword, compelling for SERPs.
- meta_description: SEO meta description <=155 chars, includes primary keyword + CTA, summarises the answer.
- og_title: social share title <=70 chars (can mirror title or be more punchy).
- og_description: social share description <=200 chars.
- keywords: array of 5-10 relevant search keywords/phrases (Melbourne/Victoria suburbs and service terms where relevant).`;

    const userPrompt = `Topic: ${topic.title}\n${topic.angle ? `Angle/notes: ${topic.angle}\n` : ""}Write the article now and respond with JSON only.`;

    const aiRes = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        response_format: { type: "json_object" },
      }),
    });

    if (!aiRes.ok) {
      const txt = await aiRes.text();
      if (aiRes.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limited by AI gateway" }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (aiRes.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Add funds in Workspace > Usage." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI gateway error ${aiRes.status}: ${txt}`);
    }

    const aiJson = await aiRes.json();
    const raw = aiJson.choices?.[0]?.message?.content ?? "{}";
    const parsed = JSON.parse(raw);

    const title: string = parsed.title || topic.title;
    const excerpt: string = parsed.excerpt || "";
    const category: string = parsed.category || "Plumbing";
    const content: string = parsed.content_markdown || "";
    const meta_title: string = (parsed.meta_title || `${title} | JO Plumbing`).slice(0, 60);
    const meta_description: string = (parsed.meta_description || excerpt).slice(0, 160);
    const og_title: string = (parsed.og_title || title).slice(0, 70);
    const og_description: string = (parsed.og_description || excerpt).slice(0, 200);
    const keywords: string[] = Array.isArray(parsed.keywords) ? parsed.keywords.slice(0, 10) : [];

    if (!content) throw new Error("AI returned empty content");

    // Build unique slug
    const baseSlug = slugify(title) || `post-${Date.now()}`;
    let slug = baseSlug;
    for (let i = 2; i < 10; i++) {
      const { data: clash } = await supabase
        .from("blog_posts")
        .select("id")
        .eq("slug", slug)
        .maybeSingle();
      if (!clash) break;
      slug = `${baseSlug}-${i}`;
    }

    const canonical_url = `https://joplumbing.com.au/blog/${slug}`;
    const nowIso = new Date().toISOString();
    const schema_jsonld = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description: excerpt,
      datePublished: nowIso,
      dateModified: nowIso,
      author: { "@type": "Organization", name: "J.O. Plumbing" },
      publisher: {
        "@type": "Organization",
        name: "J.O. Plumbing",
        logo: { "@type": "ImageObject", url: "https://joplumbing.com.au/logo.png" },
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": canonical_url },
      articleSection: category,
      keywords: keywords.join(", "),
    };

    const { data: inserted, error: insertErr } = await supabase
      .from("blog_posts")
      .insert({
        slug, title, excerpt, content, category, status: "published",
        meta_title, meta_description, og_title, og_description,
        canonical_url, keywords, schema_jsonld,
      })
      .select()
      .single();
    if (insertErr) throw insertErr;

    await supabase
      .from("blog_topics")
      .update({ used_at: new Date().toISOString() })
      .eq("id", topic.id);

    return new Response(JSON.stringify({ success: true, post: inserted }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("generate-blog-post error:", err);
    const msg = err instanceof Error ? err.message : "Unknown error";
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
