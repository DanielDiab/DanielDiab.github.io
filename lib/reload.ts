import { refCode } from "./analytics";

// After a deploy, a cached page can ask for a script chunk that no longer exists (ChunkLoadError).
// A reload brings the current page, so it happens once per tab; if that doesn't fix it, the caller falls back.
const KEY = "chunk-reload";

/** Reloads if the error is a missing chunk and this tab hasn't tried yet. Returns whether it is reloading. */
export function reloadOnce(error: Error): boolean {
  if (error.name !== "ChunkLoadError") return false;
  try {
    if (sessionStorage.getItem(KEY)) return false;
    // the counter's script counts the page as it loads, so if it's here this visit is already counted
    sessionStorage.setItem(KEY, window.goatcounter?.count ? "counted" : "done");
  } catch {
    return false; // no storage, no guard: never risk a loop
  }
  const url = new URL(location.href);
  if (refCode()) url.searchParams.set("ref", refCode());
  // a hash naming a place would jump back there; without it the browser keeps the scroll position
  if (url.hash && document.getElementById(url.hash.slice(1))) url.hash = "";
  history.replaceState(history.state, "", url);
  location.reload();
  return true;
}

/** True once, on the load that follows such a reload, when the visit was counted before it. */
export function alreadyCounted(): boolean {
  try {
    if (sessionStorage.getItem(KEY) !== "counted") return false;
    sessionStorage.setItem(KEY, "done");
    return true;
  } catch {
    return false;
  }
}
