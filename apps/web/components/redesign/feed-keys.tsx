"use client";

import { useEffect } from "react";

/** Arrow up/down moves one project at a time while the feed fills the screen; everywhere else the keys scroll as usual. */
export function FeedKeys() {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.key !== "ArrowDown" && e.key !== "ArrowUp") || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if ((e.target as HTMLElement).closest("input, textarea, select, dialog, [contenteditable]") || document.querySelector("dialog[open]")) return;
      const items = [...document.querySelectorAll<HTMLElement>("[data-feed]")];
      const middle = innerHeight / 2;
      const at = items.findIndex((el) => { const r = el.getBoundingClientRect(); return r.top <= middle && r.bottom > middle; });
      const next = at < 0 ? undefined : items[at + (e.key === "ArrowDown" ? 1 : -1)];
      if (!next) return;
      e.preventDefault();
      next.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    }
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);
  return null;
}
