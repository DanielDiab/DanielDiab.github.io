import "@fontsource-variable/tiktok-sans/standard.css";
import "@fontsource-variable/jetbrains-mono";
import "@/app/globals.css";
import "@/app/experience.css";
import Analytics from "@/components/Analytics";
import Reveal from "@/components/Reveal";
import ScrollFX from "@/components/fx/ScrollFX";
import Cursor from "@/components/fx/Cursor";
import { bootScript } from "@/lib/theme";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n/locales";

// The whole document. Each language has its own root layout (app/(en), app/(es)) so <html lang> is right in the
// exported file; both, and the 404, render this.

// The headline waits for this file, so the browser hears about it before it reads the stylesheet.
const displayFont = new URL("@fontsource-variable/tiktok-sans/files/tiktok-sans-latin-standard-normal.woff2", import.meta.url).pathname;

export default function Document({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="preload" href={displayFont} as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a className="skip" href="#main">{getContent(locale).t.common.skip}</a>
        <main id="main">{children}</main>
        <Reveal />
        <ScrollFX />
        <Cursor />
        <Analytics />
      </body>
    </html>
  );
}
