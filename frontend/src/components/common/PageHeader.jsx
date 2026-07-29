/**
 * PageHeader — Reusable page-level header with title, subtitle, and actions slot.
 * All pages should open with this component.
 */
export function PageHeader({ title, subtitle, actions, emoji }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 16,
        flexWrap: 'wrap',
        paddingBottom: 4,
      }}
    >
      {/* Title block */}
      <div>
        <h1
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            letterSpacing: '-0.01em',
            lineHeight: '32px',
            margin: 0,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          {emoji && <span style={{ fontSize: 22 }}>{emoji}</span>}
          {title}
        </h1>
        {subtitle && (
          <p
            style={{
              margin: '4px 0 0',
              fontSize: 14,
              color: 'var(--color-text-secondary)',
              lineHeight: '22px',
            }}
          >
            {subtitle}
          </p>
        )}
      </div>

      {/* Action buttons slot */}
      {actions && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {actions}
        </div>
      )}
    </div>
  );
}

export default PageHeader;
