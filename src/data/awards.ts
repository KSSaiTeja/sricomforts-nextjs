export type AwardItem = {
  id: string;
  year: string;
  title: string;
  presenter: string;
  event: string;
  scope: string;
  category: "Featured Recognitions" | "All India Awards" | "VRV Awards";
  recipient: string;
  citation: string;
  description: string;
  image: string;
  alt: string;
};

export type AchievementStat = {
  value: string;
  label: string;
};

export type ExperienceSectionData = {
  years: string;
  yearsLabel: string;
  yearsImage: string;
  titleLead: string;
  titleAccent: string;
  body: string;
  stats: readonly AchievementStat[];
};

export type AwardsSectionData = {
  label: string;
  titleLead: string;
  titleAccent: string;
  titleTrail: string;
  items: readonly AwardItem[];
};

/**
 * Experience + awards — from `docs/SRI COM Company Profile - Updated 2026.pdf`
 * and site credentials (25+ years since 2001, Daikin YOY, branches, engineers).
 */
export const experienceSection = {
  years: "25",
  yearsLabel: "Years of Experience",
  yearsImage: "/images/home/recognition.png",
  titleLead: "Delivering cooling",
  titleAccent: "you can trust.",
  body: "A 280+ strong team of designers, installers, and service specialists has delivered cooling across South India since 2001 — authorized Daikin partners with award-winning sales and service.",
  stats: [
    { value: "280+", label: "Working people" },
    { value: "9", label: "Cities with local teams" },
    { value: "24 hr", label: "Service promise" },
  ] satisfies AchievementStat[],
} as const;

/**
 * Top 10 curated awards exclusively from https://sricomforts.com/awards-and-achievements/
 * Factual inscriptions, presenting bodies, event meets, and territories.
 */
export const awardsSection = {
  label: "Awards & Recognition",
  titleLead: "Our",
  titleAccent: "Award-Winning",
  titleTrail: "Journey.",
  items: [
    {
      id: "vrv-project-management-2019",
      year: "2019",
      title: "Highest Quality & Project Management Award for VRV Systems",
      presenter: "Daikin Airconditioning India",
      event: "Daikin Dealer Meet 2021 (Udaan)",
      scope: "South Zone",
      category: "Featured Recognitions",
      recipient: "Sri Comfort Air Products & Services",
      citation: "Highest Quality & Project Management Award for VRV Systems 2019 — South Zone",
      description: "Conferred at the Daikin Dealer Meet 2021 (Udaan) to Sri Comfort Air Products & Services for achieving highest project management and installation quality across the South Zone.",
      image: "/images/awards/daikin-project-management.webp",
      alt: "Daikin Dealer Meet 2021 Highest Quality & Project Management Award for VRV Systems 2019 Plaque",
    },
    {
      id: "outstanding-chiller-sales-2019",
      year: "2019",
      title: "Outstanding Chiller Sales Award",
      presenter: "Daikin Airconditioning India",
      event: "Daikin Dealer Meet 2021 (Udaan)",
      scope: "South Zone",
      category: "Featured Recognitions",
      recipient: "Sri Comfort Air Products & Services",
      citation: "Outstanding Chiller Sales Award 2019 — South Zone",
      description: "Conferred at the Daikin Dealer Meet 2021 (Udaan) to Sri Comfort Air Products & Services in recognition of outstanding central plant and chiller sales performance in South Zone.",
      image: "/images/awards/daikin-chiller-sales.webp",
      alt: "Daikin Dealer Meet 2021 Outstanding Chiller Sales Award 2019 South Zone Plaque",
    },
    {
      id: "outstanding-vrv-sales-2019",
      year: "2019",
      title: "Outstanding VRV Sales Award",
      presenter: "Daikin Airconditioning India",
      event: "Daikin Dealer Meet 2021 (Udaan)",
      scope: "Hyderabad Branch",
      category: "Featured Recognitions",
      recipient: "Sri Comfort Air Products & Services",
      citation: "Outstanding VRV Sales Award 2019 — Hyderabad Branch",
      description: "Conferred at the Daikin Dealer Meet 2021 (Udaan) to Sri Comfort Air Products & Services in recognition of outstanding VRV sales volume across the Hyderabad Branch.",
      image: "/images/awards/daikin-vrv-sales-udaan.webp",
      alt: "Daikin Dealer Meet 2021 Outstanding VRV Sales Award 2019 Hyderabad Branch Plaque",
    },
    {
      id: "all-india-vrv-champion-2011",
      year: "2011–12",
      title: "Daikin India Highest VRV Sales Performance Award",
      presenter: "Daikin India",
      event: "Daikin National Annual Convention",
      scope: "All India",
      category: "All India Awards",
      recipient: "Sri Comfort Air Products & Services",
      citation: "Daikin India Highest VRV Sales Performance Award 2011 — All India",
      description: "National #1 award presented by Daikin India to Sri Comfort Air Products & Services for securing the highest VRV sales performance across all dealers nationwide.",
      image: "/images/awards/daikin-all-india-vrv.webp",
      alt: "Daikin India Highest VRV Sales Performance Award 2011 All India Trophy",
    },
    {
      id: "highest-vrv-sales-2016",
      year: "2015–16",
      title: "Highest VRV Sales Award",
      presenter: "Daikin Airconditioning India",
      event: "Daikin Dealer Meet 2017",
      scope: "Hyderabad Branch",
      category: "All India Awards",
      recipient: "Sri Comforts Air Products & Services",
      citation: "Highest VRV Sales Award 2016 — Hyderabad Branch",
      description: "Awarded at Daikin Dealer Meet 2017 to Sri Comforts Air Products & Services for achieving highest sales of Daikin VRV systems in the Hyderabad Branch.",
      image: "/images/awards/daikin-highest-vrv-sales-2016.webp",
      alt: "Daikin Dealer Meet 2017 Highest VRV Sales Award 2016 Trophy",
    },
    {
      id: "highest-service-quality-2016",
      year: "2015–16",
      title: "Highest Service Quality Award for Ducted & Non-Ducted Splits",
      presenter: "Daikin Airconditioning India",
      event: "Daikin Dealer Meet 2017",
      scope: "Hyderabad Branch",
      category: "All India Awards",
      recipient: "Sri Comfort Air Products & Services",
      citation: "Highest Service Quality Award for Ducted & Non-Ducted Splits 2016 — Hyderabad Branch",
      description: "Awarded at Daikin Dealer Meet 2017 to Sri Comfort Air Products & Services for achieving highest service quality for ducted and split air conditioning systems.",
      image: "/images/awards/daikin-service-quality-2016.webp",
      alt: "Daikin Dealer Meet 2017 Highest Service Quality Award for Ducted & Non-Ducted Splits 2016 Trophy",
    },
    {
      id: "highest-service-quality-2014",
      year: "2014–15",
      title: "Highest Service Quality Award for Ducted & Non-Ducted Splits",
      presenter: "Daikin Airconditioning India",
      event: "Daikin Dealer Meet",
      scope: "Hyderabad Branch",
      category: "All India Awards",
      recipient: "Sri Comfort Air Products & Services",
      citation: "Highest Service Quality Award for Ducted & Non-Ducted Splits 2014 — Hyderabad Branch",
      description: "Conferred by Daikin at the Annual Dealer Meet to Sri Comfort Air Products & Services for top service quality performance in ducted and split systems.",
      image: "/images/awards/daikin-service-quality-2014.webp",
      alt: "Daikin Dealer Meet Highest Service Quality Award for Ducted & Non-Ducted Splits 2014 Trophy",
    },
    {
      id: "highest-vrv-sales-2014",
      year: "2014–15",
      title: "Highest VRV Sales Award",
      presenter: "Daikin Airconditioning India",
      event: "Daikin Dealer Meet 2015",
      scope: "Hyderabad Branch",
      category: "VRV Awards",
      recipient: "Sri Comfort Air Products & Services",
      citation: "Highest VRV Sales Award 2014 — Hyderabad Branch",
      description: "Conferred at Daikin Dealer Meet 2015 to Sri Comfort Air Products & Services for leading regional sales of Daikin VRV air conditioning systems.",
      image: "/images/awards/daikin-highest-vrv-sales-2014.webp",
      alt: "Daikin Dealer Meet 2015 Highest VRV Sales Award 2014 Trophy",
    },
    {
      id: "quality-effort-vrv-2009",
      year: "2008–10",
      title: "Power of Excellence — Quality Effort for VRV System",
      presenter: "Daikin Airconditioning India",
      event: "Daikin Power of Excellence",
      scope: "Hyderabad Region",
      category: "VRV Awards",
      recipient: "Sri Comfort Air Products & Services, Hyderabad",
      citation: "Awarded for Quality Effort, VRV System 2008-09 — Sri Comfort Air Products & Services, Hyderabad",
      description: "Official Daikin Power of Excellence citation honoring Sri Comfort Air Products & Services for exemplary installation quality in VRV systems.",
      image: "/images/awards/daikin-quality-effort-vrv.webp",
      alt: "Daikin Power of Excellence Quality Effort for VRV System Trophy",
    },
    {
      id: "daikin-md-club-platinum-2011",
      year: "2011–12",
      title: "Daikin MD Club for Platinum Member",
      presenter: "Managing Director, Daikin India",
      event: "Daikin MD Club Recognition",
      scope: "Platinum Member Tier",
      category: "All India Awards",
      recipient: "Sri Comfort Air Products & Services",
      citation: "MD Club for Platinum Member 2011-12 — Sri Comfort Air Products & Services",
      description: "Conferred directly by the Managing Director of Daikin India recognizing Sri Comfort Air Products & Services as a certified Platinum Member in the Daikin MD Club.",
      image: "/images/awards/daikin-md-club-platinum.webp",
      alt: "Daikin MD Club for Platinum Member 2011-12 Trophy",
    },
  ] satisfies AwardItem[],
} as const;
