/**
 * RoleBadge — Color-coded pill badge for user roles.
 * Renders PATIENT, DOCTOR, ADMIN with consistent semantic colors.
 */
const roleConfig = {
  PATIENT: { bg: 'var(--color-success-light, #F0FDF4)', color: 'var(--color-success, #16A34A)', label: 'Patient' },
  DOCTOR:  { bg: 'var(--color-primary-light, #EFF6FF)', color: 'var(--color-primary, #2563EB)', label: 'Doctor'  },
  ADMIN:   { bg: 'var(--color-warning-light, #FFF7ED)', color: 'var(--color-warning, #EA580C)', label: 'Admin'   },
};

export function RoleBadge({ role, size = 'sm', style }) {
  const config = roleConfig[role] ?? { bg: 'var(--color-border-light, #F1F5F9)', color: 'var(--color-text-secondary, #475569)', label: role };
  const fontSize = size === 'xs' ? 10 : size === 'sm' ? 11 : 12;
  const padding  = size === 'xs' ? '1px 6px' : size === 'sm' ? '2px 8px' : '3px 10px';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        fontSize,
        fontWeight: 600,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        padding,
        borderRadius: 'var(--radius-pill)',
        background: config.bg,
        color: config.color,
        lineHeight: '16px',
        whiteSpace: 'nowrap',
      }}
    >
      {config.label}
    </span>
  );
}

export default RoleBadge;
