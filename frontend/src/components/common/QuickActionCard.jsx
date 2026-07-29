import AppCard from './AppCard';

/** Color variant config for icon container */
const variants = {
  blue:   { bg: 'var(--color-primary-light, #EFF6FF)', icon: 'var(--color-primary, #2563EB)' },
  green:  { bg: 'var(--color-success-light, #F0FDF4)', icon: 'var(--color-success, #16A34A)' },
  purple: { bg: 'var(--color-info-light, #F5F3FF)',    icon: 'var(--color-info, #7C3AED)' },
  orange: { bg: 'var(--color-warning-light, #FFF7ED)', icon: 'var(--color-warning, #EA580C)' },
  red:    { bg: 'var(--color-danger-light, #FEF2F2)',  icon: 'var(--color-danger, #DC2626)' },
  cyan:   { bg: 'var(--color-info-light, #ECFEFF)',    icon: 'var(--color-info, #0891B2)' },
};

/**
 * QuickActionCard — Grid item for frequent actions on dashboards.
 */
export function QuickActionCard({ icon, label, description, color = 'blue', onClick }) {
  const v = variants[color] ?? variants.blue;

  return (
    <AppCard hoverable onClick={onClick} padding="16px">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 'var(--radius-md)',
            background: v.bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
            color: v.icon,
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
        <div>
          <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)', lineHeight: '18px' }}>{label}</p>
          <p style={{ margin: 0, fontSize: 11, color: 'var(--color-text-tertiary)', lineHeight: '16px', marginTop: 1 }}>{description}</p>
        </div>
      </div>
    </AppCard>
  );
}

export default QuickActionCard;
