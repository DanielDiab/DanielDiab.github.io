"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import PageLink from "@/components/PageLink";
import type { Locale } from "@/lib/i18n/locales";
import { capabilities, capabilityFallback, profile } from "@/lib/content";
import { buildCapabilityDocs, createIndex, mentions, type Trace } from "@/lib/search";
import { scrollMotion } from "@/lib/motion";

const hits = (n: number, kind: string) => `${n} ${kind} hit${n === 1 ? "" : "s"}`;
const byKey = (keys: string[]) => keys.map((k) => capabilities.find((c) => c.key === k)!).filter(Boolean);

// What I do, set as a command menu. Typing runs a small hybrid retriever:
// input guardrail, BM25 keyword search, concept search, reciprocal rank fusion. No API.
export default function CommandList({ locale }: { locale: Locale }) {
  const search = useMemo(() => createIndex(buildCapabilityDocs()), []);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(capabilities[0].key);
  const input = useRef<HTMLInputElement>(null);

  const trace: Trace | null = q.trim() ? search(q) : null;
  const missed = trace?.blocked === "off-topic";
  const close = missed && trace.nearest.length > 0;
  const rows = !trace ? capabilities
    : missed ? byKey(close ? trace.nearest.map((h) => h.doc.id) : capabilityFallback)
    : trace.blocked ? [] : byKey(trace.fused.map((h) => h.doc.id));
  const current = rows.find((r) => r.key === sel) ?? rows[0];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        input.current?.scrollIntoView({ behavior: scrollMotion(), block: "center" });
        input.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const move = (d: number) => {
    if (!rows.length) return;
    const i = Math.max(0, rows.findIndex((r) => r.key === current?.key));
    const n = rows[(i + d + rows.length) % rows.length];
    setSel(n.key);
    document.getElementById(`cmd-${n.key}`)?.focus();
  };

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (/^[a-z]$/i.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const hit = rows.find((r) => r.key === e.key.toUpperCase());
      if (hit) { setSel(hit.key); document.getElementById(`cmd-${hit.key}`)?.focus(); }
    }
  };

  return (
    <div>
      <label htmlFor="cmd-input" className="sr">Search what I do</label>
      <input
        id="cmd-input" ref={input} className="cmd-input" type="search" autoComplete="off" spellCheck={false}
        placeholder="Search what I do"
        value={q}
        onChange={(e) => { setQ(e.target.value); setSel(""); /* a new search opens its first result */ }}
        onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); move(rows[0]?.key === current?.key ? 0 : 1); document.getElementById(`cmd-${current?.key}`)?.focus(); } }}
        aria-controls="cmd-list"
      />
      {missed && (
        <p className="cmd-empty cmd-miss" role="status">
          {close ? "No exact match. These are the closest things I do" : "Nothing I do matches that, so I won\u2019t pretend. These are things I do"}, or <a href={`mailto:${profile.email}?subject=Hello%20Daniel`}>email me</a> and ask.
        </p>
      )}
      {/* a list of buttons that each expand their answer; arrow keys and letters move between them */}
      <ul className="cmd-list" id="cmd-list" aria-label="What I do" onKeyDown={onListKey}>
        {rows.map((c) => {
          const on = c.key === current?.key;
          return (
            <li key={c.key}>
              <button
                id={`cmd-${c.key}`} type="button" aria-expanded={on} className="cmd-row"
                tabIndex={on ? 0 : -1}
                onMouseEnter={() => setSel(c.key)} onFocus={() => setSel(c.key)} onClick={() => setSel(c.key)}
              >
                <span className="cmd-row-top">
                  <span className="cmd-name">{c.name}</span>
                  <span className="keycap" aria-hidden="true">{c.key}</span>
                </span>
                {on && (
                  <span className="cmd-detail">
                    <span>{c.body}</span>
                  </span>
                )}
              </button>
              {c.caveat && trace && mentions(q, c.caveat.words) && <p className="cmd-caveat">{c.caveat.text}</p>}
              {on && (
                <p className="cmd-detail cmd-proof">
                  <span>Done before: {c.proof}.</span>
                  {c.page ? <PageLink locale={locale} page={c.page}>Read the case study</PageLink> : <a href={c.hash}>See where</a>}
                </p>
              )}
            </li>
          );
        })}
      </ul>
      {trace?.blocked === "injection" && <p className="cmd-empty" role="status">The input guardrail stopped that. It reads like an instruction, not a question. Try &ldquo;documents&rdquo; or &ldquo;sales&rdquo;.</p>}
      <p className="cmd-trace" aria-live="polite">
        {trace && !trace.blocked
          ? <>Ranked in {trace.ms.toFixed(1)} ms: {hits(trace.keyword.length, "keyword")}, {hits(trace.concept.length, "concept")}{trace.concepts.length ? ` (${trace.concepts.join(", ")})` : ""}, fused by reciprocal rank. Runs in your browser.</>
          : <span className="cmd-key"><kbd>⌘K</kbd> jumps here.</span>}
      </p>
    </div>
  );
}
