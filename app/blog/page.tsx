import type { Metadata } from "next";
import { BlogIndex } from "./components";

export const metadata: Metadata = {
  title: "مجله هوش مصنوعی",
  description: "راهنماها و مقاله‌های کاربردی درباره Gemini، Claude و ابزارهای هوش مصنوعی.",
};
export const instant = false;

export default function BlogPage() {
  return <BlogIndex />;
}
