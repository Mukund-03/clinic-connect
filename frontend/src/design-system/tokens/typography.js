/**
 * Typography scale tokens for ClinicConnect.
 * Size, line-height, weight, letter-spacing for every text level.
 */

export const fontFamily = {
  sans: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  mono: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', Consolas, monospace",
};

/**
 * Each entry: { size, lineHeight, weight, letterSpacing }
 * size / lineHeight are in px (as strings for use in CSS).
 * weight is a numeric font-weight.
 * letterSpacing is an em string.
 */
export const typescale = {
  displayXL: { size: '48px', lineHeight: '56px', weight: 800, letterSpacing: '-0.025em' },
  display:   { size: '36px', lineHeight: '44px', weight: 700, letterSpacing: '-0.02em'  },
  h1:        { size: '30px', lineHeight: '38px', weight: 700, letterSpacing: '-0.015em' },
  h2:        { size: '24px', lineHeight: '32px', weight: 600, letterSpacing: '-0.01em'  },
  h3:        { size: '20px', lineHeight: '28px', weight: 600, letterSpacing: '-0.005em' },
  title:     { size: '18px', lineHeight: '26px', weight: 600, letterSpacing: '0'        },
  subtitle:  { size: '16px', lineHeight: '24px', weight: 500, letterSpacing: '0'        },
  bodyLarge: { size: '16px', lineHeight: '26px', weight: 400, letterSpacing: '0'        },
  body:      { size: '14px', lineHeight: '22px', weight: 400, letterSpacing: '0'        },
  small:     { size: '13px', lineHeight: '20px', weight: 400, letterSpacing: '0'        },
  caption:   { size: '12px', lineHeight: '18px', weight: 400, letterSpacing: '0.01em'   },
  overline:  { size: '11px', lineHeight: '16px', weight: 600, letterSpacing: '0.08em'   },
};

/** Convenience aliases matching common usage */
export const typography = {
  fontFamily,
  typescale,
  /** Base size used by Ant Design's fontSize token */
  baseFontSize: 14,
};

export default typography;
