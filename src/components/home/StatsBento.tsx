"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { statsBento as defaultStats, type StatsBentoItem } from "@/data/homepage";
import { BRAND_NAME } from "@/lib/brand";
import { registerGsap } from "@/lib/gsap/register";
import styles from "./stats-bento.module.css";

function StatCard({ item }: { item: StatsBentoItem }) {
  const accent = "accent" in item ? item.accent : undefined;

  return (
    <div className={styles.inner}>
      <p className={styles.title}>
        <span className={styles.titleValue}>{item.title}</span>
        {accent ? <span className={styles.titleAccent}>{accent}</span> : null}
      </p>
      <p className={styles.body}>{item.body}</p>
    </div>
  );
}

function getGatherOffset(
  card: HTMLElement,
  grid: HTMLElement,
  viewportScale: number,
) {
  const gridRect = grid.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const centerX = gridRect.left + gridRect.width / 2;
  const centerY = gridRect.top + gridRect.height / 2;
  const cardX = cardRect.left + cardRect.width / 2;
  const cardY = cardRect.top + cardRect.height / 2;

  let dx = cardX - centerX;
  let dy = cardY - centerY;
  const length = Math.hypot(dx, dy);

  if (length < 8) {
    dx = 0;
    dy = 1;
  } else {
    dx /= length;
    dy /= length;
  }

  const distance =
    Math.max(180, Math.min(420, length * 1.35 + 140)) * viewportScale;

  return {
    x: dx * distance,
    y: dy * distance,
    rotation: dx * -4 + dy * 2,
  };
}

type StatsBentoProps = {
  items?: readonly StatsBentoItem[];
};

export function StatsBento({ items = defaultStats.items }: StatsBentoProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    registerGsap();

    const section = sectionRef.current;
    const grid = gridRef.current;
    const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
    if (!section || !grid || cards.length === 0) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      gsap.set(cards, { autoAlpha: 1, x: 0, y: 0, scale: 1, rotate: 0 });
      return;
    }

    const isMobile = window.innerWidth < 768;
    const viewportScale = isMobile ? 0.5 : window.innerWidth < 1024 ? 0.7 : 1;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const offsets = cards.map((card) =>
      isMobile
        ? { x: 0, y: 24, rotation: 0 }
        : getGatherOffset(card, grid, viewportScale)
    );

    const onMove = (event: PointerEvent) => {
      const card = event.currentTarget as HTMLElement;
      if (card.dataset.interactive !== "true") return;
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, {
        y: -4,
        scale: 1.02,
        rotateY: px * 5,
        rotateX: py * -5,
        transformPerspective: 1000,
        duration: 0.4,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onLeave = (event: PointerEvent) => {
      const card = event.currentTarget as HTMLElement;
      if (card.dataset.interactive !== "true") return;
      gsap.to(card, {
        y: 0,
        scale: 1,
        rotateX: 0,
        rotateY: 0,
        duration: 0.55,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    const enableInteraction = () => {
      if (!canHover) return;
      cards.forEach((card) => {
        card.dataset.interactive = "true";
        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerleave", onLeave);
      });
    };

    const ctx = gsap.context(() => {
      cards.forEach((card, index) => {
        const offset = offsets[index];
        gsap.set(card, {
          x: offset.x,
          y: offset.y,
          autoAlpha: isMobile ? 0 : 1,
          scale: isMobile ? 0.98 : 0.86,
          rotate: offset.rotation,
          transformOrigin: "50% 50%",
        });
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: isMobile ? "top 90%" : "top 84%",
          once: true,
        },
        onComplete: enableInteraction,
      });

      cards.forEach((card, index) => {
        timeline.to(
          card,
          {
            x: 0,
            y: 0,
            autoAlpha: 1,
            scale: 1,
            rotate: 0,
            duration: isMobile ? 0.6 : 1.1,
            ease: isMobile ? "power2.out" : "expo.out",
          },
          index * (isMobile ? 0.07 : 0.05),
        );
      });
    }, section);

    return () => {
      cards.forEach((card) => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
      });
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-label={`${BRAND_NAME} at a glance`}
      data-motion-ignore
    >
      <div ref={gridRef} className={styles.grid}>
        {items.map((item, index) => (
          <article
            key={item.id}
            ref={(element) => {
              cardRefs.current[index] = element;
            }}
            className={styles.card}
            data-from={item.from}
          >
            <StatCard item={item} />
          </article>
        ))}
      </div>
    </section>
  );
}
