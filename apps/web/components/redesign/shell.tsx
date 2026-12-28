import type { ReactNode } from "react";
import localFont from "next/font/local";
import { Nav } from "./nav";
import { Footer } from "./footer";
import { Reveal } from "./reveal";
import { HOLD_HASH, RouteWatcher } from "./transition";
import { FeedbackDialog } from "./feedback";
import "./redesign.css";

// Fonts live in the repo (OFL, latin subset, variable): builds must not depend on Google Fonts being reachable or changing its URLs.
const display = localFont({
  src: [
    { path: "../../fonts/space-grotesk-latin.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/space-grotesk-latin.woff2", weight: "700", style: "normal" }
  ],
  variable: "--rd-display"
});
const body = localFont({ src: "../../fonts/inter-latin.woff2", weight: "100 900", variable: "--rd-body" });

/** Shared frame of the redesigned pages: fonts, nav, footer, reveal-on-scroll, page transitions. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className={`rd ${display.variable} ${body.variable}`}>
      {/* A shared link like /#about would make the browser jump while the page loads. Take the hash off before the
          section is parsed; RouteWatcher glides there once the page has settled and puts the hash back. */}
      <script dangerouslySetInnerHTML={{ __html: HOLD_HASH }} />
      <div className="rd-wrap">
        <Nav />
        <main className="rd-main">{children}</main>
        <Footer />
      </div>
      <Reveal />
      <RouteWatcher />
      <FeedbackDialog />
    </div>
  );
}
