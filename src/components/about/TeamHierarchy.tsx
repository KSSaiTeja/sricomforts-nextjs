"use client";

import Image from "next/image";
import { useState } from "react";
import { BrandText } from "@/components/brand/BrandText";
import { CrossFlicker } from "@/components/home/CrossFlicker";
import { LogoBorderCell } from "@/components/home/LogoBorderCell";
import { useIsLargeViewport } from "@/hooks/useMediaQuery";
import styles from "./team-hierarchy.module.css";

/* --------------------------------------------------------------------------
   Team Data Types & Definition
   -------------------------------------------------------------------------- */
export type HierarchicalMember = {
  id: string;
  name: string;
  role: string;
  badge?: string;
  isLead?: boolean;
  image: string;
  bio: string[];
};

export type HierarchyTier = {
  id: "executive" | "projects" | "service" | "sales" | "operations";
  tierNumber: string;
  tierName: string;
  title: string;
  tagline: string;
  isExecutive?: boolean;
  members: HierarchicalMember[];
};

export const hierarchyTiers: HierarchyTier[] = [
  {
    id: "executive",
    tierNumber: "Tier 01",
    tierName: "Executive Directorate",
    title: "Strategic Vision & Governance",
    tagline:
      "Directing Sri Comforts' regional leadership, brand partnerships, and adherence to highest engineering standards across South India since 2001.",
    isExecutive: true,
    members: [
      {
        id: "bashyam-kalyanaraman",
        name: "Bashyam Kalyanaraman",
        role: "Chief Executive Officer",
        badge: "Chief Executive Officer",
        isLead: true,
        image: "/images/team/members/bashyam-kalyanaraman.webp",
        bio: [
          "As CEO, Bashyam guides Sri Comforts' strategic growth, enterprise alliances with global manufacturers like Daikin, and long-term HVAC engineering leadership across South India.",
          "He ensures the company's core values of design excellence and customer trust remain foundational across every turnkey project.",
        ],
      },
      {
        id: "vasundara-parthasarathy",
        name: "Vasundara Parthasarathy",
        role: "Chief Operating Officer",
        badge: "Chief Operating Officer",
        isLead: true,
        image: "/images/team/members/vasundara-parthasarathy.webp",
        bio: [
          "As COO, Vasundara oversees day-to-day operations, inter-departmental synergy, and the operational systems that keep engineering, service, and procurement running in unison.",
          "Her leadership maintains Sri Comforts' rapid execution capabilities and strict adherence to project quality benchmarks.",
        ],
      },
    ],
  },
  {
    id: "projects",
    tierNumber: "Division 01",
    tierName: "Projects & Engineering",
    title: "Turnkey Project Execution & Engineering",
    tagline:
      "Led by Krishnamachari K (AGM Projects), our engineering division delivers AutoCAD drafting, chiller implementations, piping, and project commercials.",
    members: [
      {
        id: "krishnamachari-k",
        name: "Krishnamachari K",
        role: "AGM Projects",
        badge: "Division Head • Projects",
        isLead: true,
        image: "/images/team/members/krishnamachari-k.webp",
        bio: [
          "Heading Sri Comforts' turnkey Projects & Engineering division with decades of comprehensive HVAC project management.",
          "He directs large-scale commercial, hospital, IT park, and industrial cooling installations from initial groundbreaking through final handover.",
        ],
      },
      {
        id: "ashok-reddy",
        name: "Ashok Reddy",
        role: "Project Manager",
        badge: "Project Management",
        image: "/images/team/members/ashok-reddy.webp",
        bio: [
          "Ashok manages on-site execution, milestones, contractor scheduling, and technical compliance across high-density commercial developments.",
          "He coordinates closely with general contractors and architectural teams for seamless HVAC delivery.",
        ],
      },
      {
        id: "selvam-t",
        name: "Selvam T",
        role: "Senior Projects Engineer",
        badge: "Projects Engineering",
        image: "/images/team/members/selvam-t.webp",
        bio: [
          "Selvam oversees mechanical piping, air duct installation, and rigorous pressure testing across active project sites.",
          "His field leadership guarantees adherence to international SMACNA and ASHRAE installation standards.",
        ],
      },
      {
        id: "tj-premnath",
        name: "TJ Premnath",
        role: "Projects Chillers",
        badge: "Chiller Plants",
        image: "/images/team/members/tj-premnath.webp",
        bio: [
          "Specializing in central water-cooled and air-cooled chiller plants, chilled water pumping, and heavy industrial refrigeration.",
          "He oversees complex plant room rigging, primary-secondary pumping loops, and central plant commissioning.",
        ],
      },
      {
        id: "adil-shaik",
        name: "Adil Shaik",
        role: "Design Engg",
        badge: "Design Engineering",
        image: "/images/team/members/adil-shaik.webp",
        bio: [
          "Adil leads precision AutoCAD drafting, heat load evaluations, and MEP shop drawings that translate architectural concepts into build-ready HVAC schematics.",
          "His engineering calculations ensure every system is optimized for thermal efficiency and quiet airflow.",
        ],
      },
      {
        id: "afreen",
        name: "Afreen",
        role: "Projects Billing",
        badge: "Contracts & Billing",
        image: "/images/team/members/afreen.webp",
        bio: [
          "Afreen manages project measurement books, contractor reconciliations, client progress billings, and commercial documentation.",
          "Her diligence ensures transparent financial governance across every active project lifecycle.",
        ],
      },
    ],
  },
  {
    id: "service",
    tierNumber: "Division 02",
    tierName: "Service & Maintenance",
    title: "24-Hour SLA Delivery & Technical Care",
    tagline:
      "Led by CK Murthy, our factory-trained service unit delivers guaranteed 24-hour turnaround times for VRV diagnostic care, chillers, and AMCs.",
    members: [
      {
        id: "ck-murthy",
        name: "CK Murthy",
        role: "Service Chillers & VRV",
        badge: "Division Head • Service",
        isLead: true,
        image: "/images/team/members/ck-murthy.webp",
        bio: [
          "Directing Sri Comforts' award-winning post-sales service division with a proven record in chiller plants and VRV multi-zone systems.",
          "He oversees the technician fleet, spare parts depot, and emergency dispatch protocols upholding our 24-hour service guarantee.",
        ],
      },
      {
        id: "sanaullah",
        name: "Sanaullah",
        role: "VRV Service",
        badge: "VRV Diagnostics",
        image: "/images/team/members/sanaullah.webp",
        bio: [
          "Field specialist focusing on complex VRV diagnostic protocols, electronic expansion valve tuning, and microprocessor troubleshooting.",
          "He ensures optimal refrigerant balance and inverter compressor health across enterprise client sites.",
        ],
      },
      {
        id: "b-venkatesh",
        name: "B Venkatesh",
        role: "Sr Technician VRV",
        badge: "Senior Technician",
        image: "/images/team/members/b-venkatesh.webp",
        bio: [
          "Master technician handling complex refrigeration diagnostics, nitrogen pressure leak testing, and emergency breakdown rectification.",
          "With extensive Daikin field experience, Venkatesh leads frontline breakdown response teams.",
        ],
      },
      {
        id: "naveen-rayudu",
        name: "Naveen Rayudu",
        role: "NON VRV SERVICE",
        badge: "Commercial Service",
        image: "/images/team/members/naveen-rayudu.webp",
        bio: [
          "Naveen leads service and scheduled AMC checkups for ducted, cassette, and packaged air conditioning installations.",
          "He guarantees rapid turnaround times for retail chains, corporate offices, and institutions.",
        ],
      },
    ],
  },
  {
    id: "sales",
    tierNumber: "Division 03",
    tierName: "Sales & Commercials",
    title: "Enterprise Client Partnerships & Solutions",
    tagline:
      "Led by Sathyanarayana CH and Balaji N (Chennai), providing architectural consulting, Daikin VRV configurations, and competitive BOQs.",
    members: [
      {
        id: "sathyanarayana-ch",
        name: "Sathyanarayana CH",
        role: "Sr Sales Manager",
        badge: "Division Head • Sales",
        isLead: true,
        image: "/images/team/members/sathyanarayana-ch.webp",
        bio: [
          "Leading commercial HVAC sales across Telangana and Andhra Pradesh, partnering with developers, architects, and MEP consultants.",
          "He focuses on energy-efficient lifecycle proposals and tailored climate control systems for major developments.",
        ],
      },
      {
        id: "balaji-n",
        name: "Balaji N",
        role: "Sr. Sales Manager - Chennai",
        badge: "Regional Head • Chennai",
        isLead: true,
        image: "/images/team/members/balaji-n.webp",
        bio: [
          "Directing business expansion and enterprise HVAC solutions in Chennai and industrial corridors across Tamil Nadu.",
          "He manages key developer relationships, corporate headquarters, and institutional accounts.",
        ],
      },
      {
        id: "nandini",
        name: "Nandini",
        role: "Daikin VRV Sales",
        badge: "Daikin VRV Specialist",
        image: "/images/team/members/nandini.webp",
        bio: [
          "Specializing in Daikin VRV application sales, heat recovery evaluation, and energy modeling for luxury residences and commercial spaces.",
          "She matches client cooling requirements to high-efficiency multi-zone configurations.",
        ],
      },
      {
        id: "avinash",
        name: "Avinash",
        role: "Daikin NON VRV",
        badge: "Non-VRV Consultant",
        image: "/images/team/members/avinash.webp",
        bio: [
          "Consulting residential and commercial clients on premium non-VRV Daikin inverter systems, ducted units, and cassettes.",
          "He delivers right-sized solutions balancing comfort, air quality, and low operating costs.",
        ],
      },
      {
        id: "maheshwari",
        name: "Maheshwari",
        role: "Daikin Commercials",
        badge: "Commercial Estimations",
        image: "/images/team/members/maheshwari.webp",
        bio: [
          "Formulating competitive BOQ tenders, commercial proposals, and price negotiations in direct coordination with Daikin India.",
          "Her analysis guarantees transparent and accurate commercial quotations for our clients.",
        ],
      },
    ],
  },
  {
    id: "operations",
    tierNumber: "Division 04",
    tierName: "IT, Admin & Marketing",
    title: "Enterprise Digital Systems & Administration",
    tagline:
      "Led by Jaya Surya Ch, managing Sri Comforts' information technology backbone, corporate administration, and regional marketing.",
    members: [
      {
        id: "jaya-surya-ch",
        name: "Jaya Surya Ch",
        role: "Sr. IT, Admin & Marketing",
        badge: "Department Head • Operations",
        isLead: true,
        image: "/images/team/members/jaya-surya-ch.webp",
        bio: [
          "Directing Sri Comforts' IT systems, digital infrastructure, corporate communications, and regional brand marketing.",
          "He supports 280+ workforce members with robust operational tools, ensuring seamless communication across all eight branch offices.",
        ],
      },
    ],
  },
];

/* --------------------------------------------------------------------------
   Sub-components matching Sri Comforts' Native Leader Grid
   -------------------------------------------------------------------------- */
function LeaderDecorators() {
  return (
    <div className="crosses__wrapper">
      <div className="cross__wrapper top-left">
        <CrossFlicker />
      </div>
      <div className="cross__wrapper top-right">
        <CrossFlicker />
      </div>
      <div className="cross__wrapper bottom-right">
        <CrossFlicker />
      </div>
      <div className="cross__wrapper bottom-left">
        <CrossFlicker />
      </div>
    </div>
  );
}

function TeamMemberCard({
  member,
  index,
  total,
  activeIndex,
  isDesktop,
  isExecutive,
  onActivate,
  onDeactivate,
}: {
  member: HierarchicalMember;
  index: number;
  total: number;
  activeIndex: number | null;
  isDesktop: boolean;
  isExecutive?: boolean;
  onActivate: (index: number) => void;
  onDeactivate: () => void;
}) {
  const hasBio = Boolean(member.bio?.length);
  const isActive = activeIndex === index;
  const showMedia = !isDesktop || !isActive;
  const showResume = isActive && hasBio;
  const showLearnMore = isDesktop && hasBio && !isActive;

  return (
    <div className="leader" style={{ zIndex: total - index }}>
      <div className="leader-image">
        <LeaderDecorators />

        <LogoBorderCell className="hover__wrapper" style={{ height: "100%" }}>
          {showLearnMore ? (
            <div className="button-learn-more__wrapper">
              <button
                type="button"
                className="button-learn-more"
                onClick={() => onActivate(index)}
              >
                Learn More
              </button>
            </div>
          ) : null}

          {hasBio ? (
            <div
              className={["resume__wrapper", showResume ? "show" : ""]
                .filter(Boolean)
                .join(" ")}
              data-lenis-prevent
            >
              {member.bio.map((paragraph) => (
                <p key={paragraph}>
                  <BrandText>{paragraph}</BrandText>
                </p>
              ))}
            </div>
          ) : null}

          <div
            className={["media__wrapper", showMedia ? "show" : ""]
              .filter(Boolean)
              .join(" ")}
            onMouseLeave={isDesktop ? onDeactivate : undefined}
          >
            <div className="media__container">
              <div className="leader-image__border-child media-el image">
                <Image
                  src={member.image}
                  alt={`${member.name}, ${member.role}`}
                  fill
                  sizes="(max-width: 1023px) 50vw, 33vw"
                  draggable={false}
                  unoptimized
                  loading="eager"
                  priority
                />
              </div>
            </div>
          </div>
        </LogoBorderCell>
      </div>

      <div className="leader-content">
        <LeaderDecorators />

        <LogoBorderCell>
          <div className="leader-content__border-child">
            <div className={styles.cardMetaWrapper}>
              {member.badge ? (
                <span
                  className={`${styles.cardBadge} ${
                    isExecutive
                      ? styles.cardBadgeExecutive
                      : member.isLead
                      ? styles.cardBadgeLead
                      : ""
                  }`}
                >
                  {member.badge}
                </span>
              ) : null}
              <p className="body-5 l-name title-h4">{member.name}</p>
              <p className="body-6 l-role label-3">{member.role}</p>
            </div>
          </div>
        </LogoBorderCell>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Main Component: TeamHierarchy
   -------------------------------------------------------------------------- */
export function TeamHierarchy() {
  const isDesktop = useIsLargeViewport();
  const [selectedDept, setSelectedDept] = useState<string>("all");
  const [activeCardIndex, setActiveCardIndex] = useState<{
    tierId: string;
    index: number;
  } | null>(null);

  const displayedTiers =
    selectedDept === "all"
      ? hierarchyTiers
      : hierarchyTiers.filter((tier) => tier.id === selectedDept);

  const totalMembers = hierarchyTiers.reduce(
    (acc, tier) => acc + tier.members.length,
    0
  );

  return (
    <div className={styles.section} id="our-team-hierarchy">
      {/* Filter Toolbar */}
      <nav className={styles.filterToolbar} aria-label="Team divisions filter">
        <div className={styles.filterTabs} role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={selectedDept === "all"}
            className={`${styles.filterBtn} ${
              selectedDept === "all" ? styles.filterBtnActive : ""
            }`}
            onClick={() => setSelectedDept("all")}
          >
            All Hierarchy
            <span className={styles.filterCount}>{totalMembers}</span>
          </button>

          {hierarchyTiers.map((tier) => {
            const isActive = selectedDept === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.filterBtn} ${
                  isActive ? styles.filterBtnActive : ""
                }`}
                onClick={() => setSelectedDept(tier.id)}
              >
                {tier.tierName}
                <span className={styles.filterCount}>{tier.members.length}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Render Hierarchical Tiers */}
      {displayedTiers.map((tier, tierIdx) => {
        const centerItems = tier.members.length <= 2;
        const showConduit =
          selectedDept === "all" && tierIdx === 0 && displayedTiers.length > 1;

        return (
          <div key={tier.id} className={styles.tierBlock}>
            {/* Tier / Division Header */}
            <header className={styles.tierHeader}>
              <span className={styles.tierTag}>
                {tier.tierNumber} • {tier.tierName}
              </span>
              <h3 className={styles.tierTitle}>{tier.title}</h3>
              <p className={styles.tierDesc}>{tier.tagline}</p>
            </header>

            {/* Grid of Leaders using Native LeaderCard & LogoBorderCell */}
            <div className="about-leaders-wrapper">
              <div
                className={[
                  "about-leaders",
                  centerItems ? "about-leaders--center" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {tier.members.map((member, memberIdx) => (
                  <TeamMemberCard
                    key={`${tier.id}-${member.id}`}
                    member={member}
                    index={memberIdx}
                    total={tier.members.length}
                    isDesktop={isDesktop}
                    isExecutive={tier.isExecutive}
                    activeIndex={
                      activeCardIndex?.tierId === tier.id
                        ? activeCardIndex.index
                        : null
                    }
                    onActivate={(idx) =>
                      setActiveCardIndex({ tierId: tier.id, index: idx })
                    }
                    onDeactivate={() => setActiveCardIndex(null)}
                  />
                ))}
              </div>
            </div>

            {/* Architectural Connecting Conduit to next tier */}
            {showConduit ? (
              <div className={styles.conduitWrapper} aria-hidden>
                <div className={styles.conduitLine} />
                <div className={styles.conduitPill}>
                  <div className={styles.conduitPulseDot} />
                  <span>Cross-Functional Divisions</span>
                  <div className={styles.conduitPulseDot} />
                </div>
                <div className={styles.conduitLine} />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
