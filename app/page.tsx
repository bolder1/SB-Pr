import { Hero } from "@/components/home/Hero";
import { LogoKeywordStrip } from "@/components/home/LogoKeywordStrip";
import { SelectedWork } from "@/components/home/SelectedWork";
import { PhilosophyCounters } from "@/components/home/PhilosophyCounters";
import { Process } from "@/components/home/Process";
import { BeyondInterfaces } from "@/components/home/BeyondInterfaces";
import { ExperienceList } from "@/components/home/ExperienceList";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { PlaygroundTeaser } from "@/components/home/PlaygroundTeaser";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoKeywordStrip />
      <SelectedWork />
      <PhilosophyCounters />
      <Process />
      <BeyondInterfaces />
      <ExperienceList />
      <AboutTeaser />
      <PlaygroundTeaser />
    </>
  );
}
