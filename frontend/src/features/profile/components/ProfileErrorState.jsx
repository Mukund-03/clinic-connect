import { Button } from 'antd';
import { ReloadOutlined, WarningOutlined } from '@ant-design/icons';
import { AppCard, EmptyState, PageContainer, PageHeader } from '../../../components/common';

export function ProfileErrorState({ error, onRetry }) {
  const errorMessage =
    error?.response?.data?.message ||
    error?.message ||
    'Unable to load profile data.';

  return (
    <PageContainer>
      <PageHeader title="My Profile" subtitle="Account Settings & Information" />

      <AppCard style={{ minHeight: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <EmptyState
          icon={<WarningOutlined style={{ color: 'var(--color-danger)', fontSize: 36 }} />}
          title="Failed to Load Profile"
          description={errorMessage}
          action={
            <Button
              type="primary"
              icon={<ReloadOutlined />}
              onClick={onRetry}
              style={{ borderRadius: 'var(--radius-md)' }}
            >
              Retry Loading
            </Button>
          }
        />
      </AppCard>
    </PageContainer>
  );
}

export default ProfileErrorState;
