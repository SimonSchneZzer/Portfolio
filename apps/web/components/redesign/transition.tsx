"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ComponentProps, type MouseEvent } from "react";

// Page changes run inside the View Transitions API: the old page slides away, the new one slides in, and elements
// with the same view-transition-name (project screenshot, title) move from their old place to the new one.
// Browsers without the API, or with reduced motion, simply navigate.

let finish: (() => void) | null = null;

// "← All work" returns to where the visitor left the home page, like the browser's back button: no glide from the top.
let homeY: number | null = null;
let returning = false;

/** Runs before the new page is shown, so it appears at the right place with its cards already visible. */
function restoreHome() {
  if (!returning) return;
  returning = false;
  const root = document.querySelector<HTMLElement>(".rd");
  root?.classList.add("rd-still");
  const work = document.getElementById("work");
  const top = homeY ?? (work ? work.getBoundingClientRect().top + scrollY - 24 : 0);
  scrollTo({ top, behavior: "instant" });
  root?.querySelectorAll(".rd-reveal").forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add("is-in"); });
  requestAnimationFrame(() => requestAnimationFrame(() => root?.classList.remove("rd-still")));
}

type HashWindow = Window & { __rdHash?: string };

/** Inline script (runs while the HTML is parsed): holds back the hash so the browser doesn't jump to it. */
export const HOLD_HASH =
  "if(location.hash.length>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches){window.__rdHash=location.hash;history.replaceState(history.state,'',location.pathname+location.search)}";

/** Glides to a held-back hash (shared link or link from another page) and puts it back into the address. */
function glideToHeldHash(delay: number) {
  const w = window as HashWindow;
  const hash = w.__rdHash;
  if (!hash) return;
  w.__rdHash = undefined;
  setTimeout(() => {
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(history.state, "", location.pathname + location.search + hash);
  }, delay);
}

/** Resolves the pending transition once the new route has rendered. Mounted once in the shell. */
export function RouteWatcher() {
  const pathname = usePathname();
  useEffect(() => {
    restoreHome();
    const transitioning = finish !== null;
    finish?.();
    finish = null;
    // after a page transition wait until the new page has faded in; on first load just let it settle
    glideToHeldHash(transitioning ? 700 : 350);
  }, [pathname]);
  return null;
}

type Doc = Document & { startViewTransition?: (cb: () => Promise<void>) => unknown };

/** `back`: return to the last position on the home page (or to the projects if the visit started elsewhere). */
export function TLink({ href, onClick, back = false, ...rest }: ComponentProps<typeof Link> & { href: string; back?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();

  function handle(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    const doc = document as Doc;
    const target = new URL(href, location.href);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (target.pathname === pathname) {
      // same page: glide to the section ourselves (the router would jump)
      const el = target.hash ? document.getElementById(decodeURIComponent(target.hash.slice(1))) : null;
      if (!el) return;
      e.preventDefault();
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      history.pushState(null, "", target.hash);
      return;
    }
    if (pathname === "/") homeY = scrollY;
    const go = () => router.push(back || target.hash ? target.pathname + target.search : href, { scroll: !back });
    if (back) returning = true;
    if (back && (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      e.preventDefault();
      go();
      return;
    }
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    // Link into a section of another page (e.g. /#ask): arrive at the top, then glide down instead of jumping
    if (target.hash && !back) (window as HashWindow).__rdHash = target.hash;
    // Only the clicked project's screenshot and title travel to the new page
    e.currentTarget.querySelectorAll<HTMLElement>("[data-vt]").forEach((el) => { el.style.viewTransitionName = el.dataset.vt!; });
    doc.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve;
          go();
          setTimeout(() => { if (finish === resolve) { finish = null; resolve(); } }, 1500); // never hang
        })
    );
  }

  return <Link href={href} onClick={handle} {...rest} />;
}
