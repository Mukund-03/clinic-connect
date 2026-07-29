/**
 * PageContainer — Wraps every page with consistent max-width, padding,
 * and vertical spacing. The single source of truth for page layout.
 */
export function PageContainer({ children, className = '' }) {
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        width: '100%',
      }}
    >
      {children}
    </div>
  );
}

export default PageContainer;
