/**
 * Spacing scale tokens — 4px base unit.
 * Use numeric keys (matching the scale step) or named aliases.
 * All values as px strings.
 */

export const spacing = {
  /** 4px */  1:  '4px',
  /** 8px */  2:  '8px',
  /** 12px */ 3:  '12px',
  /** 16px */ 4:  '16px',
  /** 20px */ 5:  '20px',
  /** 24px */ 6:  '24px',
  /** 32px */ 8:  '32px',
  /** 40px */ 10: '40px',
  /** 48px */ 12: '48px',
  /** 64px */ 16: '64px',
  /** 80px */ 20: '80px',
  /** 96px */ 24: '96px',

  // Named semantic aliases
  /** Component inner padding — tight */   xs:  '8px',
  /** Component inner padding — normal */  sm:  '12px',
  /** Component inner padding — medium */  md:  '16px',
  /** Component inner padding — large */   lg:  '24px',
  /** Section / page padding */            xl:  '32px',
  /** Page top / large section gap */      '2xl': '48px',

  // Layout constants
  /** Fixed sidebar width */          sidebarWidth:          '240px',
  /** Collapsed sidebar — icon only */ sidebarCollapsedWidth: '72px',
  /** Header height */                 headerHeight:          '64px',
  /** Content max-width */             contentMaxWidth:       '1280px',
  /** Default page horizontal pad */   pagePaddingX:          '32px',
  /** Default page vertical pad */     pagePaddingY:          '32px',
};

export default spacing;
