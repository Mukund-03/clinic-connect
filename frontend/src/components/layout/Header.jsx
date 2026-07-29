import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import SearchBox from './SearchBox';
import NotificationBell from './NotificationBell';
import UserMenu from './UserMenu';

export function Header({ collapsed, setCollapsed }) {
  return (
    <header
      style={{
        height: 'var(--header-height)',
        background: 'var(--color-header-bg)',
        borderBottom: '1px solid var(--color-border)',
        boxShadow: 'var(--shadow-header)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        position: 'sticky',
        top: 0,
        zIndex: 40,
        gap: 16,
      }}
    >
      {/* ── Left: Toggle ─────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            width: 36,
            height: 36,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--color-border)',
            background: 'transparent',
            cursor: 'pointer',
            color: 'var(--color-text-secondary)',
            transition: 'all var(--motion-normal) var(--ease-standard)',
            fontSize: 15,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--color-border-light)';
            e.currentTarget.style.color = 'var(--color-text-primary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = 'var(--color-text-secondary)';
          }}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        </button>
      </div>

      {/* ── Center: Search ────────────────────────── */}
      <SearchBox />

      {/* ── Right: Actions + User ─────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
        <NotificationBell count={3} />
        <div style={{ width: 1, height: 24, background: 'var(--color-border)', margin: '0 4px' }} />
        <UserMenu />
      </div>
    </header>
  );
}

export default Header;

