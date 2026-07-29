import { Button } from 'antd';
import { EditOutlined, CloseOutlined } from '@ant-design/icons';
import { AppCard, RoleBadge, UserAvatar } from '../../../components/common';

export function ProfileHeaderCard({ profile, isEditing, onEdit, onCancel, role }) {
  const fullName = profile
    ? `${profile.firstName ?? ''} ${profile.lastName ?? ''}`.trim() || 'User Profile'
    : 'User Profile';

  return (
    <AppCard padding="24px">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <UserAvatar user={profile} size="xl" ring />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: 'var(--color-text-primary)', letterSpacing: '-0.01em' }}>
                {fullName}
              </h2>
              <RoleBadge role={role} size="sm" />
            </div>

            <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--color-text-secondary)' }}>
              {profile?.email}
            </p>

            {profile?.registrationNumber && (
              <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--color-text-tertiary)' }}>
                Reg. No: <strong style={{ color: 'var(--color-text-secondary)' }}>{profile.registrationNumber}</strong>
              </p>
            )}
          </div>
        </div>

        <div>
          {isEditing ? (
            <Button
              icon={<CloseOutlined />}
              onClick={onCancel}
              style={{ borderRadius: 'var(--radius-md)', fontWeight: 500 }}
            >
              Cancel Edit
            </Button>
          ) : (
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={onEdit}
              style={{ borderRadius: 'var(--radius-md)', fontWeight: 500 }}
            >
              Edit Profile
            </Button>
          )}
        </div>
      </div>
    </AppCard>
  );
}

export default ProfileHeaderCard;
