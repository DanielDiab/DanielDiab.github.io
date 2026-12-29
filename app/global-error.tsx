"use client";

// Replaces the whole document when the layout itself fails. The stylesheets already loaded stay; importing them
// here again would split the site's CSS into several files and slow every page down.
import { usePathname } from "next/navigation";
import ErrorPage from "@/components/ErrorPage";
import { failedLocale } from "@/lib/i18n/failure";

export default function GlobalError({ error }: { error: Error }) {
  return (
    <html lang={failedLocale(usePathname())}>
      <body><title>Daniel Diab</title><main><ErrorPage error={error} /></main></body>
    </html>
  );
}
