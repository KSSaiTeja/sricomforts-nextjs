import Image from "next/image";
import type { CSSProperties } from "react";
import { BRAND_NAME } from "@/lib/brand";
import { LOGO_LOCKUP } from "@/components/brand/logoDimensions";

/** Site lockup — header/footer only; favicon stays unchanged */
export const BRAND_LOGO_SRC = "/logo/full-logo-white.png";

type FullLogoProps = {
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
};

export function FullLogo({ className, style, priority }: FullLogoProps) {
  return (
    <Image
      src={BRAND_LOGO_SRC}
      alt={BRAND_NAME}
      width={LOGO_LOCKUP.full.width}
      height={LOGO_LOCKUP.full.height}
      className={className}
      style={style}
      priority={priority}
      loading={priority ? "eager" : undefined}
      // Avoid Next image optimizer crushing the thin ® strokes
      unoptimized
      sizes="(min-width: 1600px) 351px, (min-width: 1024px) 312px, 260px"
    />
  );
}
