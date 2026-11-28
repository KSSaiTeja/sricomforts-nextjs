"use client";

import Image from "next/image";
import { useState } from "react";
import { BrandText } from "@/components/brand/BrandText";
import { CrossFlicker } from "@/components/home/CrossFlicker";
import { LogoBorderCell } from "@/components/home/LogoBorderCell";
import { useIsLargeViewport } from "@/hooks/useMediaQuery";
import {
  hierarchyTiers as defaultTiers,
  type HierarchicalMember,
  type HierarchyTier,
} from "@/data/teamHierarchy";
import styles from "./team-hierarchy.module.css";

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
type TeamHierarchyProps = {
  /** Divisions with their members. Defaults to the built-in team. */
  tiers?: HierarchyTier[];
};

export function TeamHierarchy({ tiers: hierarchyTiers = defaultTiers }: TeamHierarchyProps) {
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
