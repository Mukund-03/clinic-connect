import AppCard from './AppCard';

/** Color variant config */
const variants = {
  blue:   { iconBg: 'var(--color-primary-light, #EFF6FF)', iconColor: 'var(--color-primary, #2563EB)', valueColor: 'var(--color-primary-active, #1E40AF)' },
  green:  { iconBg: 'var(--color-success-light, #F0FDF4)', iconColor: 'var(--color-success, #16A34A)', valueColor: '#15803D' },
  purple: { iconBg: 'var(--color-info-light, #F5F3FF)',    iconColor: 'var(--color-info, #7C3AED)', valueColor: '#6D28D9' },
  orange: { iconBg: 'var(--color-warning-light, #FFF7ED)', iconColor: 'var(--color-warning, #EA580C)', valueColor: '#C2410C' },
  red:    { iconBg: 'var(--color-danger-light, #FEF2F2)',  iconColor: 'var(--color-danger, #DC2626)', valueColor: '#B91C1C' },
  cyan:   { iconBg: 'var(--color-info-light, #ECFEFF)',    iconColor: 'var(--color-info, #0891B2)', valueColor: '#0E7490' },
};

/**
 * StatCard — Displays a single metric with icon, label, value, and optional link.
 * Used on dashboard overview sections.
 *
 * @param {string}    title       - Short metric label (e.g. "Upcoming Appointments")
 * @param {string}    value       - The metric value (e.g. "5", "85%")
 * @param {ReactNode} icon        - Ant Design icon element
 * @param {string}    color       - Variant key: blue | green | purple | orange | red | cyan
 * @param {string}    [sublabel]  - Secondary text below value
 * @param {string}    [linkText]  - Optional CTA text (e.g. "View details →")
 * @param {function}  [onLink]    - Callback when linkText is clicked
 */
export function StatCard({ title, value, icon, color = 'blue', sublabel, linkText, onLink }) {
  const v = variants[color] ?? variants.blue;

  return (
    <AppCard hoverable>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
        {/* Icon container */}
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 'var(--radius-lg)',
            background: v.iconBg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            fontSize: 20,
            color: v.iconColor,
          }}
        >
          {icon}
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <p
            style={{
              margin: 0,
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: 'var(--color-text-tertiary)',
              lineHeight: '16px',
            }}
          >
            {title}
          </p>
          <p
            style={{
              margin: '6px 0 0',
              fontSize: 26,
              fontWeight: 700,
              color: v.valueColor,
              lineHeight: '30px',
              letterSpacing: '-0.02em',
            }}
          >
            {value}
          </p>
          {sublabel && (
            <p style={{ margin: '3px 0 0', fontSize: 12, color: 'var(--color-text-tertiary)', lineHeight: '18px' }}>
              {sublabel}
            </p>
          )}
          {linkText && (
            <button
              onClick={onLink}
              style={{
                marginTop: 8,
                fontSize: 12,
                fontWeight: 500,
                color: 'var(--color-primary)',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 3,
                transition: 'color var(--motion-normal) var(--ease-standard)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-primary-hover)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-primary)')}
            >
              {linkText} <span style={{ fontSize: 10 }}>→</span>
            </button>
          )}
        </div>
      </div>
    </AppCard>
  );
}

export default StatCard;
