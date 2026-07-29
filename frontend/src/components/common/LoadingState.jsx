import { Spin } from 'antd';

/**
 * LoadingState — Centered spinner used for async content areas.
 * Prefer this over ad-hoc Spin usage to ensure consistent sizing.
 */
export function LoadingState({ message, fullPage = false }) {
  const style = fullPage
    ? {
        position: 'fixed',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-background)',
        zIndex: 9999,
        gap: 16,
      }
    : {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 24px',
        gap: 12,
      };

  return (
    <div style={style}>
      <Spin size="large" />
      {message && (
        <p
          style={{
            margin: 0,
            fontSize: 13,
            color: 'var(--color-text-tertiary)',
            fontWeight: 500,
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}

export default LoadingState;
