/**
 * SectionHeader — Subsection heading within a page.
 * Lighter than PageHeader; used inside cards or between content groups.
 */
export function SectionHeader({ title, description, actions, divider = false }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 12,
        flexWrap: 'wrap',
        paddingBottom: divider ? 12 : 0,
        borderBottom: divider ? '1px solid var(--color-divider)' : 'none',
        marginBottom: divider ? 4 : 0,
      }}
    >
      <div>
        <h2
          style={{
            fontSize: 15,
            fontWeight: 600,
            color: 'var(--color-text-primary)',
            margin: 0,
            lineHeight: '22px',
          }}
        >
          {title}
        </h2>
        {description && (
          <p
            style={{
              margin: '2px 0 0',
              fontSize: 13,
              color: 'var(--color-text-secondary)',
              lineHeight: '20px',
            }}
          >
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {actions}
        </div>
      )}
    </div>
  );
}

export default SectionHeader;
