import { About } from "@/components/sections/About";
import { Activity } from "@/components/sections/Activity";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { LandslideTerrain } from "@/components/sections/LandslideTerrain";
import { Research } from "@/components/sections/Research";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Skills } from "@/components/sections/Skills";
import { UnscrollExplorer } from "@/components/sections/UnscrollExplorer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <LandslideTerrain />
      <UnscrollExplorer />
      <Research />
      <About />
      <Skills />
      <Activity />
      <Contact />
    </>
  );
}
