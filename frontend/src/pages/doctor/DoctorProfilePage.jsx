import { useState } from 'react';
import { PageContainer, PageHeader } from '../../components/common';
import { useDoctorProfile } from '../../features/profile/hooks/useDoctorProfile';
import ProfileHeaderCard from '../../features/profile/components/ProfileHeaderCard';
import DoctorProfileSection from '../../features/profile/components/DoctorProfileSection';
import ProfileSkeleton from '../../features/profile/components/ProfileSkeleton';
import ProfileErrorState from '../../features/profile/components/ProfileErrorState';

export function DoctorProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const { profile, isLoading, isError, error, refetch, updateProfile, isUpdating } = useDoctorProfile();

  if (isLoading) {
    return <ProfileSkeleton />;
  }

  if (isError) {
    return <ProfileErrorState error={error} onRetry={refetch} />;
  }

  const handleSave = async (data) => {
    try {
      await updateProfile(data);
      setIsEditing(false);
    } catch {
      // Backend error displayed by Axios interceptor / React Query
    }
  };

  return (
    <PageContainer>
      <PageHeader
        title="Doctor Profile"
        subtitle="Manage your professional details, credentials, and contact information"
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <ProfileHeaderCard
          profile={profile}
          isEditing={isEditing}
          onEdit={() => setIsEditing(true)}
          onCancel={() => setIsEditing(false)}
          role="DOCTOR"
        />

        <DoctorProfileSection
          profile={profile}
          isEditing={isEditing}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
          isSaving={isUpdating}
        />
      </div>
    </PageContainer>
  );
}

export default DoctorProfilePage;
