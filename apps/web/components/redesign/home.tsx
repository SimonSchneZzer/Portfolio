import { Shell } from "./shell";
import { Hero } from "./hero";
import { Work } from "./work";
import { About } from "./about";
import { AskSection } from "./ask";
import { VorleserToast } from "@/components/vorleser-toast";

/** Redesign 2026 (branch "redesign"): dark first, coral accent, logo "S with cursor". */
export function Home() {
  return (
    <Shell>
      <Hero />
      <Work />
      <About />
      <AskSection />
      <VorleserToast />
    </Shell>
  );
}
