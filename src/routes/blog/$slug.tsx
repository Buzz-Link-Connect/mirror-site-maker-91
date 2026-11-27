import { createFileRoute, redirect } from "@tanstack/react-router";
import BlogPost, { STATIC_CONTENT, STATIC_SEO, type LoadedPost } from "@/pages/BlogPost";
import { POSTS } from "@/lib/blogPosts";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/blog/$slug")({
  component: BlogPost,
  // Full post is fetched in the loader so the H1 and article body are in the
  // server-rendered HTML (crawlers don't need to run JavaScript).
  loader: async ({ params }): Promise<LoadedPost> => {
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { data } = await supabase
        .from("blog_posts")
        .select("slug,title,excerpt,content,category,published_at,meta_title,meta_description,og_title,og_description,og_image,og_image_alt,canonical_url,keywords,schema_jsonld")
        .eq("slug", params.slug)
        .eq("status", "published")
        .maybeSingle();
      if (data) return { kind: "db", post: data as unknown as Extract<LoadedPost, { kind: "db" }>["post"] };
    } catch {
      // fall through to static
    }
    const post = POSTS.find((p) => p.slug === params.slug);
    if (!post) throw redirect({ to: "/learning-centre", statusCode: 301 });
    return {
      kind: "static",
      post,
      paragraphs: STATIC_CONTENT[post.slug] ?? [post.excerpt],
      seo: STATIC_SEO[post.slug] ?? { title: `${post.title} | J.O. Plumbing`, description: post.excerpt },
    };
  },
  head: ({ params, loaderData }) => {
    if (loaderData?.kind === "db") {
      const p = loaderData.post;
      const title = p.meta_title || `${p.title} | J.O. Plumbing`;
      const description = p.meta_description || p.excerpt;
      return pageHead({
        title,
        description,
        path: `/blog/${params.slug}`,
        canonical: p.canonical_url || undefined,
        ogImage: p.og_image || undefined,
        keywords: p.keywords || undefined,
        ogType: "article",
      });
    }
    if (loaderData?.kind === "static") {
      return pageHead({
        title: loaderData.seo.title,
        description: loaderData.seo.description,
        path: `/blog/${params.slug}`,
        ogType: "article",
      });
    }
    return pageHead({
      title: "Plumbing guide | J.O. Plumbing Melbourne",
      description:
        "Practical plumbing advice from licensed Melbourne plumbers — costs, warning signs and how to fix common problems.",
      path: `/blog/${params.slug}`,
      ogType: "article",
    });
  },
});
