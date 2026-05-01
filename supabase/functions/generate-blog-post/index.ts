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
Write helpful, plain-English articles for homeowners. Australian English spelling. No fluff, no upselling.
Pricing references must always be described as estimates based on Victorian average plumbing rates.
Return STRICT JSON only with keys: title, excerpt, category, content_markdown.
- title: <=70 chars, compelling, specific.
- excerpt: 1-2 sentence summary, <=180 chars.
- category: one of "Drains", "Hot water", "Emergency", "Leaks", "Gas", "Maintenance", "Compliance".
- content_markdown: 700-1100 words, use ## subheadings, short paragraphs, occasional bullet lists, a closing "When to call a licensed plumber" section. Mention Melbourne/Victoria where relevant.`;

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

    const { data: inserted, error: insertErr } = await supabase
      .from("blog_posts")
      .insert({ slug, title, excerpt, content, category, status: "published" })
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
