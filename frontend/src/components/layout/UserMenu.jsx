import { Dropdown } from 'antd';
import { UserOutlined, SettingOutlined, LogoutOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../features/auth/context/AuthContext';
import UserAvatar from '../common/UserAvatar';
import RoleBadge from '../common/RoleBadge';

export function UserMenu() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleMenuClick = ({ key }) => {
    if (key === 'logout') logout();
    else if (key === 'profile') navigate('/profile');
    else if (key === 'settings') navigate('/settings');
  };

  const dropdownItems = [
    {
      key: 'user-info',
      label: (
        <div style={{ padding: '4px 4px 8px', borderBottom: '1px solid var(--color-border-light)', marginBottom: 4, minWidth: 180 }}>
          <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--color-text-primary)' }}>
            {user?.firstName} {user?.lastName}
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)', marginTop: 2 }}>
            {user?.email}
          </div>
          <div style={{ marginTop: 6 }}>
            <RoleBadge role={user?.role} size="xs" />
          </div>
        </div>
      ),
      disabled: true,
    },
    {
      key: 'profile',
      icon: <UserOutlined style={{ color: 'var(--color-text-secondary)' }} />,
      label: 'My Profile',
    },
    {
      key: 'settings',
      icon: <SettingOutlined style={{ color: 'var(--color-text-secondary)' }} />,
      label: 'Settings',
    },
    { type: 'divider' },
    {
      key: 'logout',
      icon: <LogoutOutlined style={{ color: 'var(--color-danger)' }} />,
      label: <span style={{ color: 'var(--color-danger)' }}>Sign Out</span>,
    },
  ];

  return (
    <Dropdown
      menu={{ items: dropdownItems, onClick: handleMenuClick }}
      trigger={['click']}
      placement="bottomRight"
      overlayStyle={{ minWidth: 200 }}
    >
      <button
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '6px 10px 6px 6px',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          background: 'transparent',
          cursor: 'pointer',
          transition: 'all var(--motion-normal) var(--ease-standard)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'var(--color-border-light)';
          e.currentTarget.style.borderColor = 'var(--color-border)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent';
        }}
      >
        <UserAvatar user={user} size="sm" />

        <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 1 }} className="hidden sm:flex">
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)', lineHeight: '18px', whiteSpace: 'nowrap' }}>
            {user?.firstName} {user?.lastName}
          </span>
          <RoleBadge role={user?.role} size="xs" />
        </div>

        <span style={{ color: 'var(--color-text-tertiary)', fontSize: 10, marginLeft: 2 }} className="hidden sm:block">
          ▾
        </span>
      </button>
    </Dropdown>
  );
}

export default UserMenu;
