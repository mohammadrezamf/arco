import type { Metadata } from "next";
import localFont from "next/font/local";
import "@mantine/core/styles.css";
import "@fontsource/material-icons";
import { AppProviders } from "@/providers/app-providers";
import "./globals.css";

const iranSans = localFont({
  src: "../public/fonts/iran-sans/IRANSansXV.woff",
  variable: "--font-iran-sans",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "آرکو | اکانت Gemini و Claude",
    template: "%s | آرکو",
  },
  description: "تهیه، بررسی و راه‌اندازی اکانت‌های Gemini و Claude با پشتیبانی انسانی.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={iranSans.variable}>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
