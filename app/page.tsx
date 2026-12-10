import type { Metadata } from "next";
import { LandingPage } from "./(section)/(landing)/components";

export const metadata: Metadata = {
  title: "آرکو | اکانت Gemini و Claude",
  description: "تهیه، بررسی و راه‌اندازی اکانت‌های Gemini و Claude با پشتیبانی انسانی.",
};
export const instant = false;

export default function HomePage() {
  return <LandingPage />;
}
