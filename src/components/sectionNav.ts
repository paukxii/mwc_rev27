import type { MouseEvent } from "react";

/**
 * Section nav links (Home, Schedules, Give, logo...).
 * On the home page, scroll directly — this works every time, even when the
 * URL hash is already that section (a plain Link click would do nothing then,
 * which made Home feel broken). From other pages, let the Link navigate home
 * and MainPage's hash effect does the scrolling.
 */
export function handleSectionClick(
  e: MouseEvent,
  hash: string,
  pathname: string,
) {
  if (pathname !== "/") return; // let React Router navigate to /#section
  e.preventDefault();
  if (hash === "#hero") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
  }
  window.history.replaceState(null, "", `/${hash}`);
}
