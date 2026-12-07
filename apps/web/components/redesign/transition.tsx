"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ComponentProps, type MouseEvent } from "react";

// Page changes run inside the View Transitions API: the old page slides away, the new one slides in, and elements
// with the same view-transition-name (project screenshot, title) move from their old place to the new one.
// Browsers without the API, or with reduced motion, simply navigate.

let finish: (() => void) | null = null;

/** Resolves the pending transition once the new route has rendered. Mounted once in the shell. */
export function RouteWatcher() {
  const pathname = usePathname();
  useEffect(() => {
    finish?.();
    finish = null;
  }, [pathname]);
  return null;
}

type Doc = Document & { startViewTransition?: (cb: () => Promise<void>) => unknown };

export function TLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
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
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    // Only the clicked project's screenshot and title travel to the new page
    e.currentTarget.querySelectorAll<HTMLElement>("[data-vt]").forEach((el) => { el.style.viewTransitionName = el.dataset.vt!; });
    doc.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve;
          router.push(href, { scroll: !target.hash });
          setTimeout(() => { if (finish === resolve) { finish = null; resolve(); } }, 1500); // never hang
        })
    );
  }

  return <Link href={href} onClick={handle} {...rest} />;
}
