/**
 * StatusBadge — Semantic badge for appointment / record statuses.
 * Maps status strings to colors consistently across the application.
 */
const statusConfig = {
  COMPLETED:  { bg: 'var(--color-success-light, #F0FDF4)', color: 'var(--color-success, #15803D)', label: 'Completed'  },
  BOOKED:     { bg: 'var(--color-primary-light, #EFF6FF)', color: 'var(--color-primary, #2563EB)', label: 'Booked'     },
  SCHEDULED:  { bg: 'var(--color-primary-light, #EFF6FF)', color: 'var(--color-primary, #2563EB)', label: 'Scheduled'  },
  PENDING:    { bg: 'var(--color-warning-light, #FFFBEB)', color: 'var(--color-warning, #B45309)', label: 'Pending'     },
  CANCELLED:  { bg: 'var(--color-danger-light, #FEF2F2)', color: 'var(--color-danger, #B91C1C)', label: 'Cancelled'  },
  ACTIVE:     { bg: 'var(--color-info-light, #ECFEFF)', color: 'var(--color-info, #0E7490)', label: 'Active'      },
  CONFIRMED:  { bg: 'var(--color-success-light, #F0FDF4)', color: 'var(--color-success, #15803D)', label: 'Confirmed'   },
  NO_SHOW:    { bg: 'var(--color-border-light, #F8FAFC)', color: 'var(--color-text-secondary, #64748B)', label: 'No Show'     },
};

export function StatusBadge({ status }) {
  const config = statusConfig[status?.toUpperCase()] ?? {
    bg: 'var(--color-border-light, #F1F5F9)',
    color: 'var(--color-text-secondary, #475569)',
    label: status ?? 'Unknown',
  };

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.04em',
        padding: '3px 9px',
        borderRadius: 'var(--radius-pill)',
        background: config.bg,
        color: config.color,
        lineHeight: '16px',
        whiteSpace: 'nowrap',
      }}
    >
      {/* Status dot */}
      <span
        style={{
          width: 5,
          height: 5,
          borderRadius: '50%',
          background: config.color,
          flexShrink: 0,
        }}
      />
      {config.label}
    </span>
  );
}

export default StatusBadge;
