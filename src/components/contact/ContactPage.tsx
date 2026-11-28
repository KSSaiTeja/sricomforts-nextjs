"use client";

import { FormReference } from "@/components/home/FormReference";
import type { ContactContent } from "@/cms/content/types";
import { ContactMap } from "@/components/contact/ContactMap";
import { ContactWaysGrid } from "@/components/contact/ContactWaysGrid";
import { PromoBannerDownload } from "@/components/contact/PromoBannerDownload";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { useSvh } from "@/hooks/useSvh";

export function ContactPage({ content }: { content: ContactContent }) {
  useSvh();

  return (
    <div id="app">
      <SiteHeader />
      <main id="app-content">
        <FormReference paddingTop="header" content={content.form} />
        <ContactMap content={content.map} />
        <PromoBannerDownload content={content.promo} />
        <ContactWaysGrid content={content.ways} />
      </main>
      <SiteFooter static />
    </div>
  );
}
