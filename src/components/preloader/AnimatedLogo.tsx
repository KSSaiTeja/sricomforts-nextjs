"use client";

import Image from "next/image";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import gsap from "gsap";
import { registerGsap } from "@/lib/gsap/register";
import { BRAND_NAME } from "@/lib/brand";
import styles from "./preloader.module.css";

/** Colored navbar lockup (brand blues + 25-year badge) for the light preloader */
export const PRELOADER_LOGO_SRC = "/logo/full-logo-color.png";
const PRELOADER_LOGO = { width: 1024, height: 145 } as const;

export type AnimatedLogoHandle = {
  play: () => gsap.core.Timeline;
};

export const AnimatedLogo = forwardRef<AnimatedLogoHandle>(function AnimatedLogo(_, ref) {
  const rootRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
  }, []);

  useImperativeHandle(ref, () => ({
    play: () => {
      registerGsap();

      const root = rootRef.current;
      const logo = logoRef.current;

      if (!root || !logo) {
        return gsap.timeline();
      }

      const timeline = gsap.timeline();

      timeline.set(root, { autoAlpha: 1 }, 0);
      timeline.fromTo(
        logo,
        { scale: 0.82, opacity: 0, transformOrigin: "center center" },
        { scale: 1, opacity: 1, ease: "custom.fastInOut", duration: 1.15 },
        0,
      );

      return timeline;
    },
  }));

  return (
    <div ref={rootRef} className={styles.animatedLogo} aria-label={BRAND_NAME}>
      <div ref={logoRef} className={styles.animatedLogoMark}>
        <Image
          src={PRELOADER_LOGO_SRC}
          alt=""
          width={PRELOADER_LOGO.width}
          height={PRELOADER_LOGO.height}
          className={styles.animatedLogoImg}
          priority
          unoptimized
          sizes="(min-width: 1024px) 420px, 72vw"
        />
      </div>
    </div>
  );
});
