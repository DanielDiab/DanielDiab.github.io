"use client";

// Replaces the whole document when the layout itself fails. The stylesheets already loaded stay; importing them
// here again would split the site's CSS into several files and slow every page down.
import ErrorPage from "@/components/ErrorPage";

export default function GlobalError({ error }: { error: Error }) {
  return (
    <html lang="en">
      <body><title>Daniel Diab</title><main><ErrorPage error={error} /></main></body>
    </html>
  );
}
