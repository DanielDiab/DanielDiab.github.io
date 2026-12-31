"use client";

import { withRef } from "@/lib/analytics";

/** Around the 404: it has its own root layout, so every link out of it loads a new document and has to carry the
 *  ?ref= code itself. The EN / ES button already does. */
export default function KeepRef({ children }: { children: React.ReactNode }) {
  const carry = (e: React.SyntheticEvent) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="/"]');
    if (!a || a.closest(".ls")) return;
    if (!a.search) a.setAttribute("href", withRef(a.getAttribute("href")!));
    // the browser follows the link as it now is, instead of Next.js following it as it was
    e.stopPropagation();
  };
  return <div style={{ display: "contents" }} onPointerDownCapture={carry} onClickCapture={carry}>{children}</div>;
}
