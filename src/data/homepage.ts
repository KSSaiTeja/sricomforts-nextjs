import { aboutSectionAnchors } from "@/data/about";
import {
  FEATURES_STEP_VIDEOS,
  homeFullscreenImage,
} from "@/lib/assets/localPaths";

export const heroTitles = [
  "We perfected cooling solutions for every space",
  "from design through install and service.",
  "South India's trusted HVAC leaders since 2001.",
  "Proven experience. Award-winning delivery.",
] as const;

export const logoWallIntro = "Cooling the spaces behind the  brands you trust";

export type SectionIntroVariant = "hp-si1" | "hp-si2" | "last-si-hp";

export type TitlePart = string | { strong: string };

export type SectionIntroductionData = {
  variant: SectionIntroVariant;
  followingLogos?: boolean;
  label?: string;
  title: string | TitlePart[];
  buttons?: { label: string; href: string }[];
};

export const sectionIntros = {
  bridge: {
    variant: "hp-si1",
    title: [
      "Imagine your space with a ",
      { strong: "proven partner" },
      " seamlessly connecting design to service.",
    ],
  },
  industry: {
    variant: "hp-si2",
    label: "Since 2001",
    title:
      "Built by teams who deliver excellence across every HVAC project",
  },
  howItWorks: {
    variant: "last-si-hp",
    label: "How it Works",
    title: "Trusted expertise that transforms your space from plan to comfort",
    buttons: [{ label: "See our approach", href: "/services/how-we-work" }],
  },
  productCatalog: {
    variant: "hp-si2",
    label: "Product Catalog",
    title: [
      "Explore ",
      { strong: "cooling systems" },
      " designed for ",
      { strong: "every space" },
      " and ",
      { strong: "scale" },
    ],
  },
} as const satisfies Record<string, SectionIntroductionData>;

export const statsBento = {
  items: [
    {
      id: "partner",
      tone: "default",
      from: "left",
      title: "2001",
      accent: "since",
      body: "HVAC excellence across South India",
    },
    {
      id: "journey",
      tone: "default",
      from: "center",
      title: "End-to-end",
      accent: "delivery",
      body: "One partner from survey through install and AMC",
    },
    {
      id: "response",
      tone: "default",
      from: "center",
      title: "24 hr",
      accent: "response",
      body: "Service guarantee when comfort can't wait",
    },
    {
      id: "engineers",
      tone: "default",
      from: "center",
      title: "280+",
      accent: "working people",
      body: "Designing, installing, and serving every project",
    },
    {
      id: "cities",
      tone: "default",
      from: "right",
      title: "8",
      accent: "cities",
      body: "Local teams across South India, one standard",
    },
  ],
} as const;

export type StatsBentoItem = {
  id: string;
  tone: string;
  from: "left" | "center" | "right";
  title: string;
  accent?: string;
  body: string;
};

export const featuresSteps = {
  items: [
    {
      label: "End-to-end HVAC solutions from design through commissioning.",
      media: FEATURES_STEP_VIDEOS[0],
    },
    {
      label: "Full visibility across design, install, and service.",
      media: FEATURES_STEP_VIDEOS[1],
    },
    {
      label: "Managed by expert teams with AutoCAD design expertise.",
      media: FEATURES_STEP_VIDEOS[2],
    },
    {
      label: "Configurable systems for sites across South India.",
      media: FEATURES_STEP_VIDEOS[3],
    },
    {
      label: "Clean rooms, cold rooms, and ventilation.",
      media: FEATURES_STEP_VIDEOS[4],
    },
    {
      label: "Service you can trust with a 24-hour response.",
      media: FEATURES_STEP_VIDEOS[5],
    },
  ],
} as const;

export const brandDifferenceSection = {
  subtitle: "That's the",
  heading: "Sri\u00A0Comforts difference.",
} as const;

export const fullscreenFeatures = {
  items: [
    {
      preTitle: "Benefit 01",
      title: "A single partner for complete HVAC peace of mind",
      description:
        "From site assessment and AutoCAD design to installation and commissioning, our integrated teams deliver precision cooling tailored to your facility from day one.",
      image: homeFullscreenImage(0),
    },
    {
      preTitle: "Benefit 02",
      title: "Easy, scalable operation",
      description:
        "Sri\u00A0Comforts was built for long-term reliability. Straightforward deployment, dedicated post-sales support, and AMC plans that keep your systems running with minimal disruption.",
      image: homeFullscreenImage(1),
    },
    {
      preTitle: "Benefit 03",
      title: "Rapid, repeatable ROI",
      description:
        "We know cooling runs on lean budgets — so we right-size every system, price transparently, and deliver measurable savings across every project.",
      image: homeFullscreenImage(2),
    },
  ],
} as const;

export const quoteSection = {
  text: "Your tireless commitment to completions of work and adherence to high standard of quality and safety is highly appreciated. I feel honored to be associated with such a wonderful team.",
  author: "T. V. Ganesh",
  role: "MEP - Head, Hyderabad Metro Rail Project",
  company: "Larsen & Toubro Construction",
  image: "/images/team/executive/venkatesh-rao.webp",
} as const;

export const formSection = {
  title: [
    "Contact us and we will be in touch ",
    "same day, your way",
  ],
  subtitle:
    "Fill out the form, and we'll be happy to discuss how Sri\u00A0Comforts can help with your next project:",
  bullets: ["Free consultation", "Site assessment call", "AMC plan review"],
  trusted: "Trusted by those who demand the best.",
  logoStripe: "/logos/placeholder/logo-stripe.svg",
  helpOptions: [
    "Schedule a consultation with an HVAC expert",
    "Request a site assessment",
    "Explore AMC plans",
    "New installation enquiry",
    "Service & support request",
    "Something else",
  ],
  successMessage:
    "Thank you for getting in touch! We'll come back to you soon.",
} as const;

export type LogoWallItem = {
  src: string;
  scale?: number;
};

/** Placeholder logos from https://logoipsum.com/ — stored in public/logos/placeholder/ */
const PLACEHOLDER_LOGO = "/logos/placeholder";

/** Client marks from SRI Comforts Company Profile.pptx slides 11–16 */
const CLIENT_LOGO = "/logos/clients";
const CLIENT_LOGO_COUNT = 100;

export const logoWallLogos: LogoWallItem[] = Array.from(
  { length: CLIENT_LOGO_COUNT },
  (_, index) => ({
    src: `${CLIENT_LOGO}/client-${String(index + 1).padStart(3, "0")}.webp`,
    scale: 85,
  }),
);

export const logoGridLogos: LogoWallItem[] = [
  { src: `${PLACEHOLDER_LOGO}/logo-01.svg`, scale: 70 },
  { src: `${PLACEHOLDER_LOGO}/logo-06.svg`, scale: 85 },
  { src: `${PLACEHOLDER_LOGO}/logo-07.svg`, scale: 85 },
  { src: `${PLACEHOLDER_LOGO}/logo-08.svg`, scale: 85 },
  { src: `${PLACEHOLDER_LOGO}/logo-09.svg`, scale: 85 },
];

export type ProjectShowcaseItem = {
  sector: string;
  title: string;
  location: string;
  href: string;
  image: { src: string; alt: string };
};

/**
 * Named projects from `docs/SRI COM Company Profile - Updated 2026.pdf`
 * (Chennai, Bangalore, chillers, government, hospitality & institutional lists).
 */
export const projectShowcase = {
  items: [
    {
      sector: "IT & Software",
      title: "Tech Mahindra — Sholinganallur",
      location: "Chennai",
      href: "/solutions/it-services",
      image: {
        src: "/images/projects/tech-mahindra-sholinganallur.webp",
        alt: "Tech Mahindra campus at Sholinganallur, Chennai",
      },
    },
    {
      sector: "Mega Infrastructure",
      title: "L&T Metro Rail — All 64 Stations",
      location: "Hyderabad",
      href: "/solutions/commercial",
      image: {
        src: "/images/projects/hyderabad-metro-stations.webp",
        alt: "L&T Hyderabad Metro Rail stations across the transit network",
      },
    },
    {
      sector: "Healthcare",
      title: "Apollo Hospitals — Jubilee Hills",
      location: "Hyderabad",
      href: "/solutions/healthcare",
      image: {
        src: "/images/projects/apollo-hospitals.webp",
        alt: "Apollo Hospitals Health City flagship campus in Jubilee Hills, Hyderabad",
      },
    },
    {
      sector: "Government Landmark",
      title: "Dr. B.R. Ambedkar Telangana Secretariat",
      location: "Hyderabad",
      href: "/solutions/commercial",
      image: {
        src: "/images/projects/telangana-secretariat.webp",
        alt: "Dr. B.R. Ambedkar Telangana State Secretariat complex, Hyderabad",
      },
    },
    {
      sector: "Retail Chain",
      title: "Ratnadeep Supermarket — 140+ Stores",
      location: "Across South India",
      href: "/solutions/hospitality-retail",
      image: {
        src: "/images/projects/ratnadeep-supermarket.webp",
        alt: "Ratnadeep Supermarket retail chain stores across South India",
      },
    },
    {
      sector: "Data Centers & IT",
      title: "CtrlS Datacenters — Tier 4 Facility",
      location: "Hyderabad",
      href: "/solutions/it-services",
      image: {
        src: "/images/projects/ctrls-datacenter.webp",
        alt: "CtrlS Tier 4 Datacenter facility in Hyderabad",
      },
    },
    {
      sector: "Hospitality & Dining",
      title: "Café Niloufer — Hitec City",
      location: "Hyderabad",
      href: "/solutions/hospitality-retail",
      image: {
        src: "/images/projects/cafe-niloufer-hitec-city.webp",
        alt: "Café Niloufer premium lounge at Hitec City, Hyderabad",
      },
    },
    {
      sector: "IT & Software",
      title: "Google — Campus & Offices",
      location: "Hyderabad",
      href: "/solutions/it-services",
      image: {
        src: "/images/projects/google-office-hyderabad.webp",
        alt: "Google campus and offices in Kondapur, Hyderabad",
      },
    },
    {
      sector: "Entertainment & Tourism",
      title: "Ramoji Film City",
      location: "Hyderabad",
      href: "/solutions/hospitality-retail",
      image: {
        src: "/images/projects/ramoji-film-city.webp",
        alt: "Ramoji Film City iconic landmark entrance in Hyderabad",
      },
    },
    {
      sector: "Judiciary & Government",
      title: "High Court for the State of Telangana",
      location: "Hyderabad",
      href: "/solutions/commercial",
      image: {
        src: "/images/projects/telangana-high-court.webp",
        alt: "Historic High Court for the State of Telangana building in Hyderabad",
      },
    },
    {
      sector: "Healthcare & Chillers",
      title: "TIMS Sanathnagar — MEIL",
      location: "Hyderabad",
      href: "/solutions/healthcare",
      image: {
        src: "/images/projects/tims-sanathnagar.webp",
        alt: "TIMS Sanathnagar hospital project delivered with MEIL, Hyderabad",
      },
    },
    {
      sector: "Hospitality & Luxury",
      title: "The Golkonda Resort & Spa",
      location: "Hyderabad",
      href: "/solutions/hospitality-retail",
      image: {
        src: "/images/projects/golkonda-resorts.webp",
        alt: "The Golkonda Resort & Spa luxury retreat in Gandipet, Hyderabad",
      },
    },
    {
      sector: "Luxury Residential",
      title: "Appaswamy Real Estates — Azure & Clover",
      location: "Chennai",
      href: "/solutions/residential",
      image: {
        src: "/images/projects/appaswamy-real-estates.webp",
        alt: "Appaswamy Real Estates luxury Azure residential development in Chennai",
      },
    },
    {
      sector: "Commercial Retail",
      title: "Ideal Mall — Moula Ali",
      location: "Hyderabad",
      href: "/solutions/hospitality-retail",
      image: {
        src: "/images/projects/ideal-mall-moula-ali.webp",
        alt: "Retail cooling project at Ideal Mall, Moula Ali",
      },
    },
    {
      sector: "Government",
      title: "APCRDA — Amaravati",
      location: "Amaravati",
      href: "/solutions/commercial",
      image: {
        src: "/images/projects/apcrda-amaravati.webp",
        alt: "Government HVAC project for APCRDA, Amaravati",
      },
    },
    {
      sector: "Industrial & Manufacturing",
      title: "Pokarna Engineered Stone",
      location: "Hyderabad",
      href: "/solutions/industrial-pharma",
      image: {
        src: "/images/projects/pokarna-granite.webp",
        alt: "Industrial chiller and HVAC systems for Pokarna in Hyderabad",
      },
    },
  ] satisfies ProjectShowcaseItem[],
} as const;

export const footerSection = {
  title: "Your trust comfort journey starts today.",
  cta: { label: "Start your HVAC journey", href: "/contact" },
  technologyLinks: [
    { label: "Commercial HVAC", href: "/solutions/commercial" },
    { label: "IT Services HVAC", href: "/solutions/it-services" },
    { label: "Industrial & Pharma", href: "/solutions/industrial-pharma" },
    { label: "Healthcare HVAC", href: "/solutions/healthcare" },
    { label: "Hospitality & Retail", href: "/solutions/hospitality-retail" },
    { label: "Residential", href: "/solutions/residential" },
  ],
  serviceLinks: [
    { label: "How We Work", href: "/services/how-we-work" },
    { label: "AMC Plans", href: "/services/amc" },
    { label: "Service Request", href: "/services/service-request" },
    { label: "AC Tonnage Calculator", href: "/resources/ac-tonnage-calculator" },
    { label: "Blog", href: "/blog" },
  ],
  companyLinks: [
    { label: "About Sri\u00A0Comforts", href: `/about#${aboutSectionAnchors.about}` },
    { label: "Our Team", href: `/about#${aboutSectionAnchors.team}` },
    { label: "Our Work", href: `/about#${aboutSectionAnchors.work}` },
    { label: "Awards & Recognition", href: `/about#${aboutSectionAnchors.awards}` },
    { label: "Careers", href: "/career" },
    { label: "Contact", href: "/contact" },
  ],
  contact: {
    label: "Ready to upgrade your comfort? ",
    href: "/contact",
    phone: "+91 40 2700 1342",
    phoneHref: "tel:+914027001342",
    text: "Reach us across Hyderabad and South India.",
  },
  credentials: [
    "25+ Years of Excellence",
    "8 Cities Across South India",
    "24-Hour Service Promise",
  ],
  networks: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/sricomforts?fref=ts",
      network: "facebook",
    },
    {
      label: "Twitter",
      href: "https://twitter.com/Sricomforts",
      network: "twitter",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/sricomfortsindia/",
      network: "instagram",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/sricomforts/",
      network: "linkedin",
    },
  ],
  copyright: "Copyright Sri\u00A0Comforts © 2026 All Rights Reserved ",
  creditsByline: "by kssaiteja",
  creditsHref: "",
} as const;

export const navLinks = [
  { label: "Solutions", href: "/solutions/commercial" },
  { label: "Services", href: "/services/how-we-work" },
  { label: "Resources", href: "/blog" },
  { label: "About", href: "/about" },
] as const;

/**
 * Hero scroll sequence — v3 Kling 3.0 multi-shot (home → office → plant → dusk home).
 * See docs/hero-storyboard-v3-approval.md
 */
/** Master export fps — set after ffprobe on hero master MP4. */
export const HERO_FPS = 24;
export const HERO_DURATION_SEC = 8;

/** Override after extract + `ls … | wc -l`. */
export const HERO_DESKTOP_FRAMES = 192;
export const HERO_MOBILE_FRAMES = 192;

/** Bump when hero frames change — busts browser cache for /public/static/frames. */
export const HERO_FRAMES_VERSION =
  process.env.NEXT_PUBLIC_HERO_FRAMES_VERSION ?? "10-kling-v3";

export function getHeroFramePrefix(isDesktop: boolean) {
  return isDesktop ? `hero_v3_desktop_${HERO_FPS}` : `hero_v3_mobile_${HERO_FPS}`;
}

/** Hero frames load from /public on the same origin as the deployed site. */
export function getHeroFrameUrls(isDesktop: boolean): string[] {
  const count = isDesktop ? HERO_DESKTOP_FRAMES : HERO_MOBILE_FRAMES;
  const prefix = getHeroFramePrefix(isDesktop);
  const path = isDesktop
    ? `/static/frames/home/desktop/v3/webp/${prefix}`
    : `/static/frames/home/mobile/v3/webp/${prefix}`;

  return Array.from(
    { length: count },
    (_, index) => `${path}_${index}.webp?v=${HERO_FRAMES_VERSION}`,
  );
}
