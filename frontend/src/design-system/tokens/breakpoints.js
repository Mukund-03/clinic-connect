/**
 * Responsive breakpoint tokens.
 * Values match Tailwind CSS default breakpoints.
 */

export const breakpoints = {
  /** < 640px  — phones */            mobile:  640,
  /** >= 640px — large phones */      sm:      640,
  /** >= 768px — tablets portrait */  tablet:  768,
  /** >= 768px (alias) */             md:      768,
  /** >= 1024px — tablets landscape */ laptop: 1024,
  /** >= 1024px (alias) */             lg:    1024,
  /** >= 1280px — desktops */         desktop: 1280,
  /** >= 1280px (alias) */             xl:    1280,
  /** >= 1536px — wide displays */    wide:   1536,
  /** >= 1536px (alias) */            '2xl': 1536,
};

/**
 * Media query helpers (for use in JS if needed, e.g. matchMedia).
 */
export const mq = {
  mobile:  `(max-width: ${breakpoints.sm - 1}px)`,
  tablet:  `(min-width: ${breakpoints.md}px)`,
  laptop:  `(min-width: ${breakpoints.lg}px)`,
  desktop: `(min-width: ${breakpoints.xl}px)`,
  wide:    `(min-width: ${breakpoints.wide}px)`,
};

export default breakpoints;
