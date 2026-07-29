/**
 * Design System — Token Barrel Export
 * Import everything from here: import { colors, spacing, … } from '@/design-system/tokens';
 */

export { default as colors }     from './colors';
export { default as typography } from './typography';
export { default as spacing }    from './spacing';
export { default as radius }     from './radius';
export { default as shadows }    from './shadows';
export { default as motion }     from './motion';
export { default as breakpoints } from './breakpoints';

// Named re-exports for convenience
export { fontFamily, typescale }   from './typography';
export { duration, easing, transitions } from './motion';
export { mq }                      from './breakpoints';
