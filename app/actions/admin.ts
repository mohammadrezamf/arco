"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getAdminContext } from "@/lib/auth/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function value(formData: FormData, name: string) {
  return String(formData.get(name) ?? "").trim();
}

function validSlug(slug: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

async function requireAdmin() {
  const { supabase, user } = await getAdminContext();
  if (!supabase || !user) redirect("/admin?error=unauthorized");
  return supabase;
}

export async function signIn(formData: FormData) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/admin?error=setup");

  const email = value(formData, "email");
  const password = String(formData.get("password") ?? "");
  if (!email || !password) redirect("/admin?error=credentials");

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/admin?error=credentials");

  const { user } = await getAdminContext();
  if (!user) {
    await supabase.auth.signOut();
    redirect("/admin?error=unauthorized");
  }

  redirect("/admin");
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/admin");
}

export async function createProduct(formData: FormData) {
  const supabase = await requireAdmin();
  const name = value(formData, "name");
  const slug = value(formData, "slug").toLowerCase();
  const category = value(formData, "category");
  const description = value(formData, "description");
  const price = Number(value(formData, "price_toman"));

  if (!name || !validSlug(slug) || !category || !description || !Number.isSafeInteger(price) || price < 0) {
    redirect("/admin?error=product");
  }

  const { error } = await supabase.from("products").insert({
    name,
    slug,
    category,
    description,
    price_toman: price,
    is_published: formData.get("is_published") === "on",
  });
  if (error) redirect("/admin?error=product");

  revalidatePath("/");
  redirect("/admin?saved=product");
}

export async function updateProductPrice(formData: FormData) {
  const supabase = await requireAdmin();
  const id = value(formData, "id");
  const price = Number(value(formData, "price_toman"));
  if (!id || !Number.isSafeInteger(price) || price < 0) redirect("/admin?error=product");

  const { error } = await supabase
    .from("products")
    .update({ price_toman: price })
    .eq("id", id);
  if (error) redirect("/admin?error=product");

  revalidatePath("/");
  redirect("/admin?saved=price");
}

export async function createPost(formData: FormData) {
  const supabase = await requireAdmin();
  const title = value(formData, "title");
  const slug = value(formData, "slug").toLowerCase();
  const excerpt = value(formData, "excerpt");
  const body = value(formData, "body");
  const seoTitle = value(formData, "seo_title");
  const seoDescription = value(formData, "seo_description");
  const isPublished = formData.get("is_published") === "on";

  if (!title || !validSlug(slug) || !excerpt || !body || !seoTitle || !seoDescription) {
    redirect("/admin?error=post");
  }

  const { error } = await supabase.from("posts").insert({
    title,
    slug,
    excerpt,
    body,
    seo_title: seoTitle,
    seo_description: seoDescription,
    is_published: isPublished,
    published_at: isPublished ? new Date().toISOString() : null,
  });
  if (error) redirect("/admin?error=post");

  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  redirect("/admin?saved=post");
}
