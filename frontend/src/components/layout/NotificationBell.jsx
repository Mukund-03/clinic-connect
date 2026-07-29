import { Tooltip, Badge } from 'antd';
import { BellOutlined } from '@ant-design/icons';

export function NotificationBell({ count = 3 }) {
  return (
    <Tooltip title="Notifications" placement="bottom">
      <button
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
          position: 'relative',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'var(--color-border-light)';
          e.currentTarget.style.color = 'var(--color-text-primary)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.color = 'var(--color-text-secondary)';
        }}
      >
        <Badge count={count} size="small" offset={[2, -2]}>
          <BellOutlined style={{ fontSize: 15 }} />
        </Badge>
      </button>
    </Tooltip>
  );
}

export default NotificationBell;
