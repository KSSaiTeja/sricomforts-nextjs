"use client";

import { AboutHero } from "@/components/about/AboutHero";
import { AboutSectionIntro } from "@/components/about/AboutSectionIntro";
import { AboutFeaturesGrid } from "@/components/about/AboutFeaturesGrid";
import { TeamHierarchy } from "@/components/about/TeamHierarchy";
import { AboutStoryValues } from "@/components/about/AboutStoryValues";
import { StatsBento } from "@/components/home/StatsBento";
import { AwardsAchievements } from "@/components/shared/AwardsAchievements";
import { TestimonialsSection } from "@/components/shared/TestimonialsSection";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import {
  aboutFeaturesGrid,
  aboutHero,
  aboutLeadersIntro,
  aboutSectionAnchors,
  aboutStoryValues,
} from "@/data/about";
import { useHashScroll } from "@/hooks/useHashScroll";
import { useSvh } from "@/hooks/useSvh";

export function AboutPage() {
  useSvh();
  useHashScroll();

  return (
    <div id="app" className="about-page">
      <SiteHeader />
      <main>
        <div className="content-wrapper">
          <div className="content__wrapper">
            <AboutHero data={aboutHero} />
            <AboutFeaturesGrid data={aboutFeaturesGrid} id={aboutSectionAnchors.work} />
            <AboutStoryValues data={aboutStoryValues} />
            <StatsBento />
            <AboutSectionIntro data={aboutLeadersIntro} />
            <TeamHierarchy />
          </div>
          <TestimonialsSection />
          <AwardsAchievements id={aboutSectionAnchors.awards} />
          <SiteFooter static />
        </div>
      </main>
    </div>
  );
}
