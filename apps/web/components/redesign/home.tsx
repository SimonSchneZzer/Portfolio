import { Inter, Space_Grotesk } from "next/font/google";
import { Nav } from "./nav";
import { Hero } from "./hero";
import { Work } from "./work";
import { About } from "./about";
import { AskSection } from "./ask";
import { Footer } from "./footer";
import { Reveal } from "./reveal";
import "./redesign.css";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--rd-display" });
const body = Inter({ subsets: ["latin"], variable: "--rd-body" });

/** Redesign 2026 (branch "redesign"): dark first, coral accent, logo "S with cursor". */
export function Home() {
  return (
    <div className={`rd ${display.variable} ${body.variable}`}>
      <div className="rd-wrap">
        <Nav />
        <main>
          <Hero />
          <Work />
          <About />
          <AskSection />
        </main>
        <Footer />
      </div>
      <Reveal />
    </div>
  );
}
