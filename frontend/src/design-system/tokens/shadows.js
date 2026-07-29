/**
 * Shadow / elevation tokens.
 * Prefer the named semantic aliases (card, sidebar, modal…).
 * Raw scale (xs → xl) available for custom use.
 */

export const shadows = {
  // ─── Raw elevation scale ──────────────────────────────────────────────────
  none: 'none',
  xs:   '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  sm:   '0 1px 3px 0 rgba(0, 0, 0, 0.08), 0 1px 2px -1px rgba(0, 0, 0, 0.04)',
  md:   '0 4px 6px -1px rgba(0, 0, 0, 0.07), 0 2px 4px -2px rgba(0, 0, 0, 0.04)',
  lg:   '0 10px 15px -3px rgba(0, 0, 0, 0.07), 0 4px 6px -4px rgba(0, 0, 0, 0.04)',
  xl:   '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)',

  // ─── Semantic aliases ─────────────────────────────────────────────────────
  /** Used on all app cards */
  card:    '0 1px 3px 0 rgba(0, 0, 0, 0.06), 0 1px 2px -1px rgba(0, 0, 0, 0.03)',
  /** Card on hover — slight elevation bump */
  cardHover: '0 4px 12px -2px rgba(0, 0, 0, 0.10), 0 2px 4px -2px rgba(0, 0, 0, 0.05)',
  /** Sidebar right-edge shadow */
  sidebar:   '2px 0 8px -2px rgba(0, 0, 0, 0.06)',
  /** Header bottom shadow */
  header:    '0 1px 3px 0 rgba(0, 0, 0, 0.06)',
  /** Dropdown / popover */
  dropdown:  '0 8px 24px -4px rgba(0, 0, 0, 0.12), 0 2px 8px -2px rgba(0, 0, 0, 0.06)',
  /** Modal / dialog */
  modal:     '0 20px 60px -12px rgba(0, 0, 0, 0.20)',
  /** Focus / selected ring (used with ring CSS) */
  focus:     '0 0 0 3px rgba(37, 99, 235, 0.18)',
};

export default shadows;
