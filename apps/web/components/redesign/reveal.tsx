"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Fades sections in once when they first enter the viewport. Without JS or with reduced motion, everything is visible. */
export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.querySelector(".rd");
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    root.classList.add("rd-js");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -8% 0px" });
    root.querySelectorAll(".rd-reveal:not(.is-in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
