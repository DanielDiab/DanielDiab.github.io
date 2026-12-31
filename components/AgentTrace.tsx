"use client";

import { useEffect, useState } from "react";
import { number } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locales";
import type { Texts } from "@/lib/i18n/types";

// The hero's centrepiece: a request running through the kind of agent Daniel builds, step by step,
// with the skill behind each step. It loops, and it is labelled as an
// illustration: figures are illustrative per step,
// modelled on Charter's real budgets (US$0.0007 to US$0.0010 per conversation in the gate run of December 24, 2026).

// What each step takes, in the order of the texts (home.trace.steps).
const COSTS = [{ ms: 4, tok: 0 }, { ms: 38, tok: 0 }, { ms: 420, tok: 612 }, { ms: 96, tok: 0 }, { ms: 1180, tok: 1340 }, { ms: 6, tok: 0 }, { ms: 0, tok: 0 }];

export default function AgentTrace({ locale, t }: { locale: Locale; t: Texts["home"]["trace"] }) {
  const steps = t.steps.map((s, i) => ({ ...s, ...COSTS[i] }));
  const [step, setStep] = useState(-1);
  const [q, setQ] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStep(COSTS.length - 1); return; }
    let i = -1;
    const id = setInterval(() => {
      i += 1;
      if (i > COSTS.length + 1) { i = -1; setQ((x) => (x + 1) % t.questions.length); }
      setStep(i);
    }, 700);
    return () => clearInterval(id);
  }, []);

  const blocked = q === 2; // the third question is the injection attempt
  const upto = blocked ? Math.min(step, 0) : step;
  const ms = COSTS.slice(0, Math.max(0, upto + 1)).reduce((a, s) => a + s.ms, 0);
  const tok = COSTS.slice(0, Math.max(0, upto + 1)).reduce((a, s) => a + s.tok, 0);
  const cost = (tok / 1_000_000) * 0.4;

  return (
    <figure className="trace-card" aria-label={t.label}>
      <div className="tc-head">
        <span className="tc-dot" aria-hidden="true" />
        <span className="tc-title">{t.head}</span>
        <span className="tc-live">{t.tag}</span>
      </div>
      <p className="tc-q" key={q}><span>{t.user}</span>{t.questions[q]}</p>
      <ol className="tc-steps">
        {steps.map((s, i) => {
          const state = blocked
            ? i === 0 && step >= 0 ? "block" : step >= 1 && i > 0 ? "skip" : ""
            : i < step ? "done" : i === step ? "run" : "";
          return (
            <li key={s.k} className={state}>
              <span className="tc-n num">{String(i + 1).padStart(2, "0")}</span>
              <span className="tc-k">{s.k}</span>
              <span className="tc-tech">{s.tech}</span>
              <span className="tc-d">{s.d}</span>
            </li>
          );
        })}
      </ol>
      <div className="tc-foot num">
        {blocked && step >= 0
          ? <span className="tc-stop">{t.blocked}</span>
          : <><span>{ms} ms</span><span>{number(locale, tok)} {t.tokens}</span><span>US${number(locale, cost, 5)}</span><span>{step >= COSTS.length - 1 ? t.passed : t.running}</span></>}
      </div>
    </figure>
  );
}
