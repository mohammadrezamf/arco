import { createSupabaseServerClient } from "@/lib/supabase/server";

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  price_toman: number;
};

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  seo_title: string;
  seo_description: string;
  published_at: string | null;
};

export async function getPublishedProducts(): Promise<Product[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("products")
    .select("id, name, slug, category, description, price_toman")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  return error ? [] : (data as Product[]);
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("posts")
    .select("id, title, slug, excerpt, body, seo_title, seo_description, published_at")
    .eq("is_published", true)
    .order("published_at", { ascending: false });

  return error ? [] : (data as BlogPost[]);
}

export async function getPublishedPost(slug: string): Promise<BlogPost | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("posts")
    .select("id, title, slug, excerpt, body, seo_title, seo_description, published_at")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  return error ? null : (data as BlogPost | null);
}
