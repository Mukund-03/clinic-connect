/**
 * Motion tokens — duration and easing functions.
 * Use CSS transitions; Framer Motion is not installed.
 */

export const duration = {
  /** 100ms — micro-interactions, button press feedback */   fast:   '100ms',
  /** 150ms — icon swap, badge change */                     swift:  '150ms',
  /** 200ms — standard hover / focus transitions */          normal: '200ms',
  /** 250ms — sidebar item, dropdown */                      medium: '250ms',
  /** 300ms — sidebar collapse, page transition */           slow:   '300ms',
  /** 400ms — skeleton fade, large modal */                  slower: '400ms',
};

export const easing = {
  /** General-purpose — enter and exit */     standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
  /** Entering elements (decelerating) */     enter:    'cubic-bezier(0.0, 0, 0.2, 1)',
  /** Exiting elements (accelerating) */      exit:     'cubic-bezier(0.4, 0, 1, 1)',
  /** Elastic / spring for delight moments */ spring:   'cubic-bezier(0.34, 1.56, 0.64, 1)',
};

/** Pre-built CSS transition strings for common use cases */
export const transitions = {
  default:      `all ${duration.normal} ${easing.standard}`,
  colors:       `color ${duration.normal} ${easing.standard}, background-color ${duration.normal} ${easing.standard}, border-color ${duration.normal} ${easing.standard}`,
  opacity:      `opacity ${duration.normal} ${easing.standard}`,
  transform:    `transform ${duration.normal} ${easing.standard}`,
  shadow:       `box-shadow ${duration.normal} ${easing.standard}`,
  sidebar:      `width ${duration.slow} ${easing.standard}, padding ${duration.slow} ${easing.standard}`,
  collapse:     `width ${duration.slow} ${easing.enter}`,
  fade:         `opacity ${duration.slow} ${easing.standard}`,
};

export const motion = {
  duration,
  easing,
  transitions,
};

export default motion;
