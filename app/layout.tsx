import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Code Quest Lab — AI & Coding Adventures for Kids", template: "%s · Code Quest Lab" },
  description:
    "The interactive companion to the Code Quest Lab workbook: robot coding, debugging, data, tiny AI, prompts and invention labs for ages 8–12. No accounts, no ads, no tracking.",
  authors: [{ name: SITE.author, url: SITE.authorUrl }],
  openGraph: { type: "website", siteName: "Code Quest Lab", images: ["/book-preview/cover-front.png"] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#081426" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
};

const themeScript = `try{var t=localStorage.getItem('cql-theme');document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');var m=localStorage.getItem('cql-motion');if(m)document.documentElement.dataset.motion=m}catch(e){document.documentElement.dataset.theme='dark'}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only z-50 rounded-lg bg-solar px-4 py-2 font-bold text-navy focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
