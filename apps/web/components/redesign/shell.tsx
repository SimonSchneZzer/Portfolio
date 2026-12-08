import type { ReactNode } from "react";
import { Inter, Space_Grotesk } from "next/font/google";
import { Nav } from "./nav";
import { Footer } from "./footer";
import { Reveal } from "./reveal";
import { HOLD_HASH, RouteWatcher } from "./transition";
import { FeedbackDialog } from "./feedback";
import "./redesign.css";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--rd-display" });
const body = Inter({ subsets: ["latin"], variable: "--rd-body" });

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
