import { SearchOutlined } from '@ant-design/icons';

export function SearchBox() {
  return (
    <div style={{ flex: 1, maxWidth: 460 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          background: 'var(--color-border-light)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          padding: '0 12px',
          height: 36,
          cursor: 'text',
          transition: 'border-color var(--motion-normal) var(--ease-standard), box-shadow var(--motion-normal) var(--ease-standard)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'var(--color-primary)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'var(--color-border)';
        }}
      >
        <SearchOutlined style={{ color: 'var(--color-text-tertiary)', fontSize: 14, flexShrink: 0 }} />
        <span style={{ fontSize: 13, color: 'var(--color-text-tertiary)', flex: 1 }}>
          Search anything…
        </span>
        <kbd
          style={{
            fontSize: 10,
            fontFamily: 'monospace',
            color: 'var(--color-text-tertiary)',
            background: 'var(--color-border)',
            padding: '2px 6px',
            borderRadius: 4,
            flexShrink: 0,
            letterSpacing: 0,
          }}
        >
          Ctrl K
        </kbd>
      </div>
    </div>
  );
}

export default SearchBox;
