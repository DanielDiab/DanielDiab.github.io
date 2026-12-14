"use client";

import { useEffect, useRef, useState } from "react";

// A figure like "70+" or "~20". The HTML always carries the real value, so it reads right without
// script and with reduced motion. With motion allowed, a figure that starts below the fold is reset
// to zero and counts up once it scrolls into view; one already on screen is left alone, so it never
// flashes from the real value to zero.
export default function CountUp({ value, className }: { value: string; className?: string }) {
  const m = value.match(/^(\D*)(\d+)(.*)$/);
  const target = m ? parseInt(m[2], 10) : 0;
  const [n, setN] = useState(target);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!m || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const run = (t: number) => {
        const k = Math.min(1, (t - t0) / 1400);
        setN(Math.round(target * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(run);
      };
      raf = requestAnimationFrame(run);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); setN(target); };
  }, [value]);
  if (!m) return <b className={className}>{value}</b>;
  // assistive tech reads the real figure once, never the numbers in between
  return (
    <b ref={ref} className={className}>
      <span aria-hidden="true">{`${m[1]}${n}${m[3]}`}</span>
      <span className="sr">{value}</span>
    </b>
  );
}
