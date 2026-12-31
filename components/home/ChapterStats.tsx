import CountUp from "@/components/CountUp";
import type { Content } from "@/lib/content";

/** The chapter in four figures, on the home page and on /ieee/. */
export default function ChapterStats({ c }: { c: Content }) {
  return (
    <ul className="cm-stats">
      {c.t.common.chapter.stats.map((s, i) => (
        <li key={s.small} className="rise" style={{ "--i": i + 2 } as React.CSSProperties}><CountUp value={s.big} className="display num" /><span>{s.small}</span></li>
      ))}
    </ul>
  );
}
