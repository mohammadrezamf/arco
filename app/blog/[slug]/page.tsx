import type { Metadata } from "next";
import { ArticleContent } from "./components";
import { getPublishedPost } from "@/lib/content";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};
export const instant = false;

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return { title: "مقاله پیدا نشد" };

  return {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  return <ArticleContent slug={slug} />;
}
