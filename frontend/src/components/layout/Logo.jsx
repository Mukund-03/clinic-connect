/**
 * Logo — ClinicConnect brand mark + wordmark.
 * Gracefully collapses to icon-only in sidebar collapsed mode.
 */
export function Logo({ collapsed }) {
  return (
    <div
      className="flex items-center select-none overflow-hidden"
      style={{
        height: 'var(--header-height)',
        padding: collapsed ? '0' : '0 20px',
        justifyContent: collapsed ? 'center' : 'flex-start',
        transition: 'padding var(--motion-slow) var(--ease-standard)',
      }}
    >
      {/* Icon mark */}
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 'var(--radius-md)',
          background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-hover) 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        CC
      </div>

      {/* Wordmark */}
      {!collapsed && (
        <div
          className="ml-2.5 flex flex-col leading-none"
          style={{
            opacity: collapsed ? 0 : 1,
            transition: 'opacity var(--motion-normal) var(--ease-standard)',
          }}
        >
          <span
            className="font-bold tracking-tight text-slate-900 whitespace-nowrap"
            style={{ fontSize: 15, letterSpacing: '-0.3px' }}
          >
            ClinicConnect
          </span>
          <span
            className="text-slate-400 whitespace-nowrap"
            style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.02em', marginTop: 1 }}
          >
            Healthcare Platform
          </span>
        </div>
      )}
    </div>
  );
}

export default Logo;
