import { createFileRoute } from "@tanstack/react-router";
import BlogPost from "@/pages/BlogPost";
import { pageHead } from "@/lib/pageHead";
import { supabase } from "@/integrations/supabase/client";

type PostSeo = {
  title: string;
  description: string;
  ogImage?: string;
  canonical?: string;
  keywords?: string[];
};

export const Route = createFileRoute("/blog/$slug")({
  component: BlogPost,
  // Fetched in the loader so the post's title/description are present in the
  // server-rendered HTML instead of only being set after hydration.
  loader: async ({ params }): Promise<PostSeo | null> => {
    try {
      const { data } = await supabase
        .from("blog_posts")
        .select("title,excerpt,meta_title,meta_description,og_title,og_description,og_image,canonical_url,keywords")
        .eq("slug", params.slug)
        .eq("status", "published")
        .maybeSingle();
      if (!data) return null;
      const post = data as Record<string, string | string[] | null>;
      const title = (post.meta_title as string) || `${post.title as string} | JO Plumbing`;
      const description = (post.meta_description as string) || ((post.excerpt as string) ?? "");
      return {
        title: (post.og_title as string) || title,
        description: (post.og_description as string) || description,
        ogImage: (post.og_image as string) || undefined,
        canonical: (post.canonical_url as string) || undefined,
        keywords: (post.keywords as string[]) || undefined,
      };
    } catch {
      return null;
    }
  },
  head: ({ params, loaderData }) =>
    pageHead({
      title: loaderData?.title ?? "Plumbing guide | J.O. Plumbing Melbourne",
      description:
        loaderData?.description ??
        "Practical plumbing advice from licensed Melbourne plumbers — costs, warning signs and how to fix common problems.",
      path: `/blog/${params.slug}`,
      canonical: loaderData?.canonical,
      ogImage: loaderData?.ogImage,
      keywords: loaderData?.keywords,
      ogType: "article",
    }),
});
