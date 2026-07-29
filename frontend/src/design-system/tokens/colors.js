/**
 * Semantic color tokens for ClinicConnect.
 * Never use raw hex values inside components — always import from here.
 */

export const colors = {
  // ─── Brand / Primary ──────────────────────────────────────────────────────
  primary:       '#2563EB', // blue-600
  primaryHover:  '#1D4ED8', // blue-700
  primaryActive: '#1E40AF', // blue-800
  primaryLight:  '#EFF6FF', // blue-50  — active state bg, subtle highlights
  primaryMedium: '#BFDBFE', // blue-200 — borders on primary-tinted elements

  // ─── Secondary / Neutral Brand ────────────────────────────────────────────
  secondary:     '#64748B', // slate-500

  // ─── Status ───────────────────────────────────────────────────────────────
  success:       '#16A34A', // green-600
  successLight:  '#F0FDF4', // green-50
  successMedium: '#BBF7D0', // green-200

  warning:       '#D97706', // amber-600
  warningLight:  '#FFFBEB', // amber-50
  warningMedium: '#FDE68A', // amber-200

  danger:        '#DC2626', // red-600
  dangerLight:   '#FEF2F2', // red-50
  dangerMedium:  '#FECACA', // red-200

  info:          '#0891B2', // cyan-600
  infoLight:     '#ECFEFF', // cyan-50
  infoMedium:    '#A5F3FC', // cyan-200

  // ─── Page Structure ───────────────────────────────────────────────────────
  background:      '#F8FAFC', // slate-50  — page / app background
  surface:         '#FFFFFF', // white     — cards, panels
  surfaceElevated: '#FFFFFF', // white     — modals, popovers (elevation via shadow)

  // ─── Borders & Dividers ───────────────────────────────────────────────────
  border:      '#E2E8F0', // slate-200
  borderLight: '#F1F5F9', // slate-100
  divider:     '#E2E8F0', // slate-200

  // ─── Typography ───────────────────────────────────────────────────────────
  textPrimary:   '#0F172A', // slate-900 — headings, primary content
  textSecondary: '#475569', // slate-600 — body, descriptions
  textTertiary:  '#94A3B8', // slate-400 — hints, placeholders, timestamps
  muted:         '#CBD5E1', // slate-300 — disabled labels
  disabled:      '#94A3B8', // slate-400 — disabled controls

  // ─── Interactive ──────────────────────────────────────────────────────────
  overlay:   'rgba(15, 23, 42, 0.48)',
  focusRing: 'rgba(37, 99, 235, 0.20)',

  // ─── Sidebar ──────────────────────────────────────────────────────────────
  sidebarBg:          '#FFFFFF',
  sidebarBorder:      '#F1F5F9', // slate-100 — very subtle right border
  sidebarText:        '#475569', // slate-600
  sidebarActiveText:  '#2563EB', // blue-600
  sidebarActiveBg:    '#EFF6FF', // blue-50
  sidebarHoverBg:     '#F8FAFC', // slate-50
  sidebarIcon:        '#94A3B8', // slate-400
  sidebarActiveIcon:  '#2563EB', // blue-600
  sidebarDangerText:  '#EF4444', // red-500
  sidebarDangerHoverBg: '#FEF2F2',

  // ─── Header ───────────────────────────────────────────────────────────────
  headerBg:     '#FFFFFF',
  headerBorder: '#E2E8F0',

  // ─── Card ─────────────────────────────────────────────────────────────────
  cardBg:     '#FFFFFF',
  cardBorder: '#E2E8F0',
};

export default colors;
