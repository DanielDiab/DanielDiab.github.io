// Visits and clicks, counted by GoatCounter without cookies. Its script is a copy in public/vendor/,
// so no third-party code runs here; scripts/csp.mjs allows sending counts to this address only.
export const COUNTER = "https://danielporfolio.goatcounter.com/count";

// The ?ref= code someone arrived with. It lives in memory only, so it lasts while they stay on the site.
let ref = "";
export const refCode = () => ref;

/** The same address with the code added, for links that load a new document (another language) and would lose it. */
export function withRef(href: string) {
  if (!ref) return href;
  const [path, hash] = href.split("#");
  return `${path}?ref=${ref}${hash ? `#${hash}` : ""}`;
}

/** Reads ?ref= once on arrival. A code that isn't 1-20 letters, digits, "-" or "_" is dropped from the address,
 *  because the counter's script also sends the address's query. */
export function readRef() {
  const url = new URL(location.href);
  const codes = url.searchParams.getAll("ref");
  if (!codes.length) return;
  if (codes.length === 1 && /^[A-Za-z0-9_-]{1,20}$/.test(codes[0])) { ref = codes[0]; return; }
  url.searchParams.delete("ref");
  history.replaceState(history.state, "", url);
}

type Hit = { path: string; title?: string; referrer?: string; event?: boolean };
declare global {
  interface Window { goatcounter?: { referrer?: string; no_onload?: boolean; count?: (hit?: Hit) => void } }
}

/** Counts a click under a short name, e.g. "resume-download". Does nothing where counting is off. */
export const track = (name: string) => window.goatcounter?.count?.({ path: name, title: name, event: true });
