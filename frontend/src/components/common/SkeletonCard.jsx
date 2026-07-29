/**
 * SkeletonCard — Animated shimmer placeholder matching AppCard dimensions.
 * Use while async data is loading to prevent layout shift.
 */
function SkeletonLine({ width = '100%', height = 14, style = {} }) {
  return (
    <div
      className="skeleton-shimmer"
      style={{
        width,
        height,
        borderRadius: 'var(--radius-sm)',
        ...style,
      }}
    />
  );
}

export function SkeletonCard({ lines = 3, showAvatar = false }) {
  return (
    <div
      style={{
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
        boxShadow: 'var(--shadow-card)',
        padding: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      {showAvatar && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            className="skeleton-shimmer"
            style={{ width: 40, height: 40, borderRadius: 'var(--radius-pill)', flexShrink: 0 }}
          />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <SkeletonLine width="60%" height={13} />
            <SkeletonLine width="40%" height={11} />
          </div>
        </div>
      )}
      {Array.from({ length: lines }).map((_, i) => (
        <SkeletonLine
          key={i}
          width={i === lines - 1 ? '70%' : '100%'}
          height={13}
        />
      ))}
    </div>
  );
}

/** Stat card skeleton */
export function SkeletonStatCard() {
  return (
    <div
      style={{
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
        boxShadow: 'var(--shadow-card)',
        padding: 20,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
        <div
          className="skeleton-shimmer"
          style={{ width: 44, height: 44, borderRadius: 'var(--radius-lg)', flexShrink: 0 }}
        />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <SkeletonLine width="55%" height={11} />
          <SkeletonLine width="35%" height={26} />
          <SkeletonLine width="45%" height={11} />
        </div>
      </div>
    </div>
  );
}

export default SkeletonCard;
