import { InboxOutlined } from '@ant-design/icons';

/**
 * EmptyState — Placeholder shown when a list or section has no content.
 * Consistent icon, title, description, and optional action CTA.
 */
export function EmptyState({
  icon,
  title = 'Nothing here yet',
  description,
  action,
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 24px',
        textAlign: 'center',
        gap: 12,
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 'var(--radius-xl)',
          background: 'var(--color-border-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 24,
          color: 'var(--color-text-tertiary)',
          marginBottom: 4,
        }}
      >
        {icon ?? <InboxOutlined />}
      </div>
      <div>
        <p
          style={{
            margin: 0,
            fontSize: 15,
            fontWeight: 600,
            color: 'var(--color-text-primary)',
            lineHeight: '22px',
          }}
        >
          {title}
        </p>
        {description && (
          <p
            style={{
              margin: '4px 0 0',
              fontSize: 13,
              color: 'var(--color-text-tertiary)',
              lineHeight: '20px',
              maxWidth: 320,
            }}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div style={{ marginTop: 8 }}>{action}</div>}
    </div>
  );
}

export default EmptyState;
