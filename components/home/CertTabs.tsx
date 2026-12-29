"use client";

import { useEffect, useState } from "react";
import type { Credential } from "@/lib/content";
import { fill } from "@/lib/i18n/format";

// Every certification, one issuer at a time. All panels are in the page, so search engines and
// people without script still get the first one; the tabs only choose which shows.
export default function CertTabs({ t, groups }: { t: { label: string; verify: string }; groups: { issuer: string; items: Credential[] }[] }) {
  const [k, setK] = useState(0);
  // The hero's "1st" links to the IEEEXtreme award, so its tab has to be the one showing.
  useEffect(() => {
    const ieee = groups.findIndex((g) => g.issuer === "IEEE");
    const onHash = () => { if (window.location.hash === "#ieeextreme" && ieee >= 0) setK(ieee); };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [groups]);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (k + (e.key === "ArrowRight" ? 1 : -1) + groups.length) % groups.length;
    setK(n);
    document.getElementById(`cert-tab-${n}`)?.focus();
  };
  const total = groups.reduce((a, g) => a + g.items.length, 0);
  return (
    <div className="ct">
      <div className="ct-tabs" role="tablist" aria-label={fill(t.label, { n: total })} onKeyDown={onKey}>
        {groups.map((g, i) => (
          <button key={g.issuer} id={`cert-tab-${i}`} type="button" role="tab" aria-selected={i === k} aria-controls={`cert-panel-${i}`} tabIndex={i === k ? 0 : -1} onClick={() => setK(i)}>
            {g.issuer}<span className="num">{g.items.length}</span>
          </button>
        ))}
      </div>
      {groups.map((g, i) => (
        <div key={g.issuer} id={`cert-panel-${i}`} role="tabpanel" aria-labelledby={`cert-tab-${i}`} hidden={i !== k}>
        <ul className="ct-list">
          {g.items.map((it, j) => (
            <li key={it.name} style={{ "--i": j } as React.CSSProperties}>
              <b>{it.name}</b>
              <span className="num">{it.date}</span>
              {it.id && <code>ID {it.id}</code>}
              {it.url ? <a href={it.url}>{t.verify}</a> : <i />}
            </li>
          ))}
        </ul>
        </div>
      ))}
    </div>
  );
}
