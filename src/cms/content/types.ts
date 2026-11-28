import type { AboutSectionIntroData } from "@/data/about";
import type { BlogCategory, BlogPost } from "@/data/blog";
import type { CareerJob } from "@/data/careers";

export type BlogContent = {
  categories: BlogCategory[];
  posts: BlogPost[];
};

export type CareersContent = {
  hero: { src: string; alt: string };
  culture: AboutSectionIntroData;
  jobBoardHeading: string;
  locations: string[];
  departments: string[];
  jobs: CareerJob[];
  apply: { email: string; intro: string };
};

export type ContactFormContent = {
  title: string[];
  subtitle: string;
  bullets: string[];
  trusted: string;
  logoStripe: string;
  helpOptions: string[];
  successMessage: string;
};

export type ContactWayCard =
  | {
      type: "link";
      theme: "light" | "dark";
      title: string;
      description?: string;
      icon?: string;
      href: string;
      openInNewTab: boolean;
    }
  | {
      type: "action";
      theme: "light" | "dark";
      title: string;
      description?: string;
      icon?: string;
      ariaLabel: string;
    }
  | {
      type: "subscribe";
      theme: "light" | "dark";
      title: string;
      emailLabel: string;
      emailPlaceholder: string;
      submitLabel: string;
      successMessage: string;
    };

export type ContactContent = {
  form: ContactFormContent;
  map: {
    eyebrow: string;
    title: string;
    directionsLabel: string;
    iframeTitle: string;
    embedUrl: string;
  };
  promo: {
    eyebrow: string;
    title: string;
    emailLabel: string;
    emailPlaceholder: string;
    submitLabel: string;
    submittingLabel: string;
    successMessage: string;
    image: { src: string; alt: string };
    assetUrl: string;
  };
  ways: {
    eyebrow: string;
    title: string;
    cards: ContactWayCard[];
  };
};
