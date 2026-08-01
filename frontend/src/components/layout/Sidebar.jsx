import { Tooltip } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  CalendarOutlined,
  UserOutlined,
  LogoutOutlined,
  TeamOutlined,
  MedicineBoxOutlined,
  FileTextOutlined,
  SettingOutlined,
  ShopOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../features/auth/context/AuthContext';
import Logo from './Logo';

const SIDEBAR_WIDTH = 240;
const SIDEBAR_COLLAPSED_WIDTH = 72;

/** ─── Nav Item ─────────────────────────────────────────────────────── */
function NavItem({ icon, label, path, isActive, collapsed, onClick, danger = false }) {
  const baseStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: collapsed ? 0 : 10,
    justifyContent: collapsed ? 'center' : 'flex-start',
    padding: collapsed ? '10px 0' : '10px 12px',
    borderRadius: 'var(--radius-nav)',
    cursor: 'pointer',
    transition: 'background-color var(--motion-normal) var(--ease-standard), color var(--motion-normal) var(--ease-standard)',
    userSelect: 'none',
    width: '100%',
    background: isActive ? 'var(--color-primary-light)' : 'transparent',
    color: isActive
      ? 'var(--color-primary)'
      : danger
        ? 'var(--color-danger)'
        : 'var(--color-text-secondary)',
    fontWeight: isActive ? 600 : 400,
    fontSize: 14,
    border: 'none',
    outline: 'none',
    position: 'relative',
  };

  const iconStyle = {
    fontSize: 16,
    flexShrink: 0,
    color: isActive
      ? 'var(--color-primary)'
      : danger
        ? 'var(--color-danger)'
        : 'var(--color-text-tertiary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 20,
    height: 20,
    transition: 'color var(--motion-normal) var(--ease-standard)',
  };

  const item = (
    <button
      style={baseStyle}
      onClick={() => onClick(path, danger)}
      onMouseEnter={(e) => {
        if (!isActive) {
          e.currentTarget.style.background = danger
            ? 'var(--color-danger-light)'
            : 'var(--color-border-light)';
          e.currentTarget.style.color = danger
            ? 'var(--color-danger)'
            : 'var(--color-text-primary)';
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.color = danger
            ? 'var(--color-danger)'
            : 'var(--color-text-secondary)';
        }
      }}
    >
      {/* Left active indicator bar */}
      {isActive && (
        <span
          style={{
            position: 'absolute',
            left: -8,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 3,
            height: 20,
            background: 'var(--color-primary)',
            borderRadius: '0 3px 3px 0',
          }}
        />
      )}

      <span style={iconStyle}>{icon}</span>
      {!collapsed && (
        <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {label}
        </span>
      )}
      {isActive && !collapsed && (
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: 'var(--color-primary)',
            flexShrink: 0,
            opacity: 0.6,
          }}
        />
      )}
    </button>
  );

  if (collapsed) {
    return (
      <Tooltip title={label} placement="right" arrow={false}>
        {item}
      </Tooltip>
    );
  }
  return item;
}

/** ─── Nav Section Label ─────────────────────────────────────────────── */
function NavSectionLabel({ label, collapsed }) {
  if (collapsed) return <div style={{ height: 8 }} />;
  return (
    <div
      style={{
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: '0.08em',
        color: 'var(--color-text-tertiary)',
        textTransform: 'uppercase',
        padding: '12px 12px 4px',
      }}
    >
      {label}
    </div>
  );
}

/** ─── Main Sidebar Component ────────────────────────────────────────── */
export function Sidebar({ collapsed, isMobile, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const isDoctor = user?.role === 'DOCTOR';
  const dashboardPath = isDoctor ? '/doctor/dashboard' : '/patient/dashboard';

  const doctorMainItems = [
    { key: dashboardPath, icon: <DashboardOutlined />, label: 'Dashboard' },
    { key: '/doctor/appointments', icon: <CalendarOutlined />, label: 'Appointments' },
    { key: '/doctors', icon: <TeamOutlined />, label: 'My Patients' },
    { key: '/prescriptions', icon: <MedicineBoxOutlined />, label: 'Prescriptions' },
  ];

  const doctorPracticeItems = [
    { key: '/doctor/clinics', icon: <ShopOutlined />, label: 'Clinics' },
    { key: '/doctor/availability', icon: <ClockCircleOutlined />, label: 'Availability' },
  ];

  const doctorAccountItems = [
    { key: '/profile', icon: <UserOutlined />, label: 'My Profile' },
    { key: '/settings', icon: <SettingOutlined />, label: 'Settings' },
  ];

  const patientMainItems = [
    { key: dashboardPath, icon: <DashboardOutlined />, label: 'Dashboard' },
    { key: '/appointments', icon: <CalendarOutlined />, label: 'Appointments' },
    { key: '/doctors', icon: <TeamOutlined />, label: 'Find Doctors' },
    { key: '/records', icon: <FileTextOutlined />, label: 'Medical Records' },
  ];

  const patientAccountItems = [
    { key: '/profile', icon: <UserOutlined />, label: 'My Profile' },
    { key: '/settings', icon: <SettingOutlined />, label: 'Settings' },
  ];

  const handleClick = (path, isDanger = false) => {
    if (isDanger) {
      logout();
      return;
    }
    navigate(path);
    if (isMobile && onClose) onClose();
  };

  const siderStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    bottom: 0,
    width: isMobile && collapsed ? 0 : collapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH,
    background: 'var(--color-sidebar-bg)',
    borderRight: `1px solid var(--color-border-light)`,
    boxShadow: 'var(--shadow-sidebar)',
    zIndex: 50,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    transition: `width var(--motion-slow) var(--ease-standard)`,
    flexShrink: 0,
  };

  const renderSection = (label, items) => {
    return (
      <>
        <NavSectionLabel label={label} collapsed={collapsed} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {items.map((item) => (
            <NavItem
              key={item.key}
              icon={item.icon}
              label={item.label}
              path={item.key}
              isActive={location.pathname === item.key}
              collapsed={collapsed}
              onClick={handleClick}
            />
          ))}
        </div>
      </>
    );
  };

  return (
    <aside style={siderStyle}>
      {/* ── Logo ─────────────────────────────────── */}
      <div style={{ borderBottom: '1px solid var(--color-border-light)', flexShrink: 0 }}>
        <Logo collapsed={collapsed} />
      </div>

      {/* ── Navigation ───────────────────────────── */}
      <nav
        className="sidebar-nav"
        style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          padding: collapsed ? '12px 8px' : '12px 8px',
        }}
      >
        {isDoctor ? (
          <>
            {renderSection('MAIN', doctorMainItems)}
            <div style={{ margin: '12px 0', height: 1, background: 'var(--color-border-light)' }} />
            {renderSection('PRACTICE', doctorPracticeItems)}
            <div style={{ margin: '12px 0', height: 1, background: 'var(--color-border-light)' }} />
            {renderSection('ACCOUNT', doctorAccountItems)}
          </>
        ) : (
          <>
            {renderSection('MAIN', patientMainItems)}
            <div style={{ margin: '12px 0', height: 1, background: 'var(--color-border-light)' }} />
            {renderSection('ACCOUNT', patientAccountItems)}
          </>
        )}
      </nav>

      {/* ── Footer ───────────────────────────────── */}
      <div
        style={{
          borderTop: '1px solid var(--color-border-light)',
          padding: collapsed ? '12px 8px' : '12px 8px',
          flexShrink: 0,
        }}
      >
        <NavItem
          icon={<LogoutOutlined />}
          label="Logout"
          path="logout"
          isActive={false}
          collapsed={collapsed}
          onClick={handleClick}
          danger
        />
        {!collapsed && (
          <div
            style={{
              fontSize: 10,
              color: 'var(--color-text-tertiary)',
              textAlign: 'center',
              marginTop: 12,
              letterSpacing: '0.02em',
            }}
          >
            © 2025 ClinicConnect · v1.0
          </div>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
