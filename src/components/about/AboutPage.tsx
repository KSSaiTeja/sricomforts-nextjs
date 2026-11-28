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
import { aboutSectionAnchors } from "@/data/about";
import type { AboutContent } from "@/cms/content/about";
import type { SharedContent } from "@/cms/content/shared";
import { useHashScroll } from "@/hooks/useHashScroll";
import { useSvh } from "@/hooks/useSvh";

type AboutPageProps = {
  content: AboutContent;
  shared: SharedContent;
};

export function AboutPage({ content, shared }: AboutPageProps) {
  useSvh();
  useHashScroll();

  return (
    <div id="app" className="about-page">
      <SiteHeader />
      <main>
        <div className="content-wrapper">
          <div className="content__wrapper">
            <AboutHero data={content.hero} />
            <AboutFeaturesGrid data={content.featuresGrid} id={aboutSectionAnchors.work} />
            <AboutStoryValues data={content.storyValues} />
            <StatsBento items={shared.stats} />
            <AboutSectionIntro data={content.leadersIntro} />
            <TeamHierarchy tiers={content.tiers} />
          </div>
          <TestimonialsSection
            section={shared.testimonials.section}
            items={shared.testimonials.items}
          />
          <AwardsAchievements
            id={aboutSectionAnchors.awards}
            experience={shared.awards.experience}
            awards={shared.awards.section}
          />
          <SiteFooter static />
        </div>
      </main>
    </div>
  );
}
