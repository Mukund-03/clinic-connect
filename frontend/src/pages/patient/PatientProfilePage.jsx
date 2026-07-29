import { useState } from 'react';
import { PageContainer, PageHeader } from '../../components/common';
import { usePatientProfile } from '../../features/profile/hooks/usePatientProfile';
import ProfileHeaderCard from '../../features/profile/components/ProfileHeaderCard';
import PatientProfileSection from '../../features/profile/components/PatientProfileSection';
import ProfileSkeleton from '../../features/profile/components/ProfileSkeleton';
import ProfileErrorState from '../../features/profile/components/ProfileErrorState';

export function PatientProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const { profile, isLoading, isError, error, refetch, updateProfile, isUpdating } = usePatientProfile();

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
        title="My Profile"
        subtitle="Manage your personal health profile and account information"
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <ProfileHeaderCard
          profile={profile}
          isEditing={isEditing}
          onEdit={() => setIsEditing(true)}
          onCancel={() => setIsEditing(false)}
          role="PATIENT"
        />

        <PatientProfileSection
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

export default PatientProfilePage;
