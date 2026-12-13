import type { Metadata, Viewport } from "next";
import "@fontsource-variable/tiktok-sans/standard.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import "./experience.css";
import Reveal from "@/components/Reveal";
import ScrollFX from "@/components/fx/ScrollFX";
import Cursor from "@/components/fx/Cursor";
import { bootScript } from "@/lib/theme";
import { profile } from "@/lib/content";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL, shareMetadata } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${profile.name}` },
  description: SITE_DESCRIPTION,
  authors: [{ name: profile.name, url: SITE_URL }],
  // the canonical link is set per page (app/page.tsx, app/work/[slug]/page.tsx), not inherited
  ...shareMetadata({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: "/" }),
  alternates: undefined,
};

export const viewport: Viewport = { themeColor: "#2d4351" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <main id="main">{children}</main>
        <Reveal />
        <ScrollFX />
        <Cursor />
      </body>
    </html>
  );
}
