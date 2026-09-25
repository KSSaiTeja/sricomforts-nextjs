/** Proportions from public/logo/full-logo-white.png */
export const LOGO_LOCKUP = {
  icon: { width: 34, height: 35 },
  wordmark: { width: 192, height: 36 },
  gap: 14,
  full: { width: 1024, height: 145 },
} as const;

/** On-screen lockup widths (CSS px). Source is 1024×145 (~7.1:1), +30% vs prior. */
export const LOGO_DISPLAY = {
  nav: { min: 234, max: 351 },
  drawer: { min: 234, max: 286 },
  footer: { min: 312, max: 390 },
} as const;

export const LOGO_WORDMARK = LOGO_LOCKUP.wordmark;
