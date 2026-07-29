import { Skeleton } from 'antd';
import { AppCard, PageContainer, PageHeader } from '../../../components/common';

export function ProfileSkeleton() {
  return (
    <PageContainer>
      <PageHeader title="Profile" subtitle="Loading your account details…" />
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Header Skeleton */}
        <AppCard padding="24px">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Skeleton.Avatar active size={64} shape="circle" />
            <div style={{ flex: 1 }}>
              <Skeleton.Input active size="small" style={{ width: 200, marginBottom: 8 }} />
              <Skeleton.Input active size="small" style={{ width: 140 }} />
            </div>
          </div>
        </AppCard>

        {/* Content Skeleton */}
        <AppCard padding="24px">
          <Skeleton active paragraph={{ rows: 6 }} />
        </AppCard>
      </div>
    </PageContainer>
  );
}

export default ProfileSkeleton;
