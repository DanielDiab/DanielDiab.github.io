// Visits and clicks, counted by GoatCounter without cookies. Its script is a copy in public/vendor/,
// so no third-party code runs here; scripts/csp.mjs allows sending counts to this address only.
export const COUNTER = "https://danielporfolio.goatcounter.com/count";

type Hit = { path: string; title?: string; referrer?: string; event?: boolean };
declare global {
  interface Window { goatcounter?: { count?: (hit?: Hit) => void } }
}

/** Counts a click under a short name, e.g. "resume-download". Does nothing where counting is off. */
export const track = (name: string) => window.goatcounter?.count?.({ path: name, title: name, event: true });
