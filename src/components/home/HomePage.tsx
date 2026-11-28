"use client";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SeparatorNotch } from "@/components/home/SeparatorNotch";
import { LogoWall } from "@/components/home/LogoWall";
import { SectionIntroduction } from "@/components/home/SectionIntroduction";
import { StatsBento } from "@/components/home/StatsBento";
import { FeaturesSteps } from "@/components/home/FeaturesSteps";
import { ProductCatalog } from "@/components/home/ProductCatalog";
import { ProjectsCarousel } from "@/components/home/ProjectsCarousel";
import { FormReference } from "@/components/home/FormReference";
import { TestimonialsSection } from "@/components/shared/TestimonialsSection";
import { AwardsAchievements } from "@/components/shared/AwardsAchievements";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { VideoCarousel } from "@/components/home/VideoCarousel";
import type { HomeContent } from "@/cms/content/home";
import type { SharedContent } from "@/cms/content/shared";
import { useSvh } from "@/hooks/useSvh";

type HomePageProps = {
  content: HomeContent;
  shared: SharedContent;
};

export function HomePage({ content, shared }: HomePageProps) {
  useSvh();

  return (
    <div id="app">
      <SiteHeader />
      <main id="app-content">
        <VideoCarousel />
        <SeparatorNotch />
        <LogoWall intro={content.logoWallIntro} />
        <ProductCatalog />
        <StatsBento items={shared.stats} />
        <SectionIntroduction data={content.bridge} />
        <FeaturesSteps />
        <SectionIntroduction data={content.industry} />
        <ProjectsCarousel items={content.projects} />
        <TestimonialsSection
          section={shared.testimonials.section}
          items={shared.testimonials.items}
        />
        <AwardsAchievements
          experience={shared.awards.experience}
          awards={shared.awards.section}
        />
        <FormReference />
      </main>
      <SiteFooter static />
    </div>
  );
}
