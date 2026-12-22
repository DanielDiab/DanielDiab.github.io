/** Scripted scrolls ignore the CSS reduced-motion rule, so they ask here how to move. */
export const scrollMotion = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
