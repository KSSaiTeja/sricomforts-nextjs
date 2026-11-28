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
  const { sections } = content;

  return (
    <div id="app">
      <SiteHeader />
      <main id="app-content">
        <VideoCarousel />
        <SeparatorNotch />
        {sections.logoWall ? <LogoWall intro={content.logoWallIntro} /> : null}
        {sections.products ? <ProductCatalog data={content.products} /> : null}
        {sections.stats ? <StatsBento items={shared.stats} /> : null}
        {sections.bridge ? <SectionIntroduction data={content.bridge} /> : null}
        {sections.howItWorks ? <FeaturesSteps items={content.steps} /> : null}
        {sections.projects ? (
          <>
            <SectionIntroduction data={content.industry} />
            <ProjectsCarousel items={content.projects} />
          </>
        ) : null}
        {sections.testimonials ? (
          <TestimonialsSection
            section={shared.testimonials.section}
            items={shared.testimonials.items}
          />
        ) : null}
        {sections.awards ? (
          <AwardsAchievements
            experience={shared.awards.experience}
            awards={shared.awards.section}
          />
        ) : null}
        {sections.contactForm ? <FormReference content={content.form} /> : null}
      </main>
      <SiteFooter static />
    </div>
  );
}
