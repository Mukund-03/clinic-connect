import { useState, useEffect, useCallback } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';

const SIDEBAR_WIDTH = 240;
const SIDEBAR_COLLAPSED_WIDTH = 72;
const MOBILE_BREAKPOINT = 1024;

export function AppLayout() {
  const [collapsed, setCollapsed]   = useState(false);
  const [isMobile, setIsMobile]     = useState(false);

  const handleResize = useCallback(() => {
    const mobile = window.innerWidth < MOBILE_BREAKPOINT;
    setIsMobile(mobile);
    if (mobile) setCollapsed(true);
    else setCollapsed(false);
  }, []);

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [handleResize]);

  /* How much the main content should be pushed right */
  const contentPaddingLeft = isMobile
    ? 0
    : collapsed
    ? SIDEBAR_COLLAPSED_WIDTH
    : SIDEBAR_WIDTH;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--color-background)',
        display: 'flex',
      }}
    >
      {/* ── Sidebar ───────────────────────────────── */}
      <Sidebar
        collapsed={collapsed}
        isMobile={isMobile}
        onClose={() => setCollapsed(true)}
      />

      {/* ── Mobile Overlay ────────────────────────── */}
      {isMobile && !collapsed && (
        <div
          onClick={() => setCollapsed(true)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.4)',
            zIndex: 49,
            backdropFilter: 'blur(2px)',
          }}
        />
      )}

      {/* ── Main Column ───────────────────────────── */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          paddingLeft: contentPaddingLeft,
          transition: `padding-left var(--motion-slow) var(--ease-standard)`,
          minWidth: 0, // prevent flex overflow
        }}
      >
        {/* Header */}
        <Header collapsed={collapsed} setCollapsed={setCollapsed} />

        {/* Page Content */}
        <main
          className="page-enter"
          style={{
            flex: 1,
            padding: '32px',
            maxWidth: 1280,
            width: '100%',
            alignSelf: 'center',
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
