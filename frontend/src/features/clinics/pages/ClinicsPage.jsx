import { useState } from 'react';
import { Button } from 'antd';
import { PlusOutlined, ShopOutlined, ReloadOutlined } from '@ant-design/icons';
import {
  PageContainer,
  PageHeader,
  EmptyState,
  SkeletonCard,
  AppCard,
} from '../../../components/common';
import {
  useDoctorClinics,
  useCreateClinic,
  useUpdateClinic,
  useDeleteClinic,
} from '../hooks/useClinics';
import ClinicCard from '../components/ClinicCard';
import ClinicFormModal from '../components/ClinicFormModal';

export function ClinicsPage() {
  const { clinics, isLoading, isError, refetch } = useDoctorClinics();
  const createClinicMutation = useCreateClinic();
  const updateClinicMutation = useUpdateClinic();
  const deleteClinicMutation = useDeleteClinic();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingClinic, setEditingClinic] = useState(null);

  const handleOpenCreateModal = () => {
    setEditingClinic(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (clinic) => {
    setEditingClinic(clinic);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingClinic(null);
  };

  const handleFormSubmit = async (payload) => {
    if (editingClinic) {
      await updateClinicMutation.mutateAsync({
        clinicId: editingClinic.id,
        payload,
      });
    } else {
      await createClinicMutation.mutateAsync(payload);
    }
  };

  const handleDeleteClinic = async (clinicId) => {
    await deleteClinicMutation.mutateAsync(clinicId);
  };

  const isSubmitting =
    createClinicMutation.isPending || updateClinicMutation.isPending;

  return (
    <PageContainer>
      <PageHeader
        title="Clinics"
        subtitle="Manage your practice locations and consultation configurations."
        actions={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            size="large"
            onClick={handleOpenCreateModal}
            style={{ borderRadius: 'var(--radius-md)', height: 42 }}
          >
            Add Clinic
          </Button>
        }
      />

      {/* Loading Skeleton State */}
      {isLoading && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
          <SkeletonCard rows={3} />
          <SkeletonCard rows={3} />
          <SkeletonCard rows={3} />
        </div>
      )}

      {/* Error State */}
      {isError && !isLoading && (
        <AppCard padding="40px" style={{ textAlign: 'center' }}>
          <EmptyState
            icon={<ShopOutlined style={{ fontSize: 40, color: 'var(--color-danger)' }} />}
            title="Failed to Load Clinics"
            description="We encountered an issue loading your clinics list. Please try again."
            action={
              <Button
                type="primary"
                icon={<ReloadOutlined />}
                onClick={() => refetch()}
                style={{ borderRadius: 'var(--radius-md)' }}
              >
                Retry
              </Button>
            }
          />
        </AppCard>
      )}

      {/* Empty Onboarding State */}
      {!isLoading && !isError && clinics.length === 0 && (
        <AppCard padding="48px" style={{ textAlign: 'center', marginTop: 12 }}>
          <EmptyState
            icon={
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  background: 'var(--color-primary-light)',
                  color: 'var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'center',
                  fontSize: 32,
                  margin: '0 auto 16px',
                }}
              >
                <ShopOutlined />
              </div>
            }
            title="You're almost ready to start accepting appointments."
            description="Create your first clinic to begin configuring your practice and schedule."
            action={
              <Button
                type="primary"
                size="large"
                icon={<PlusOutlined />}
                onClick={handleOpenCreateModal}
                style={{
                  borderRadius: 'var(--radius-md)',
                  height: 44,
                  paddingInline: 24,
                  fontWeight: 600,
                }}
              >
                Add Your First Clinic
              </Button>
            }
          />
        </AppCard>
      )}

      {/* Clinic Cards Grid */}
      {!isLoading && !isError && clinics.length > 0 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: 24,
          }}
        >
          {clinics.map((clinic) => (
            <ClinicCard
              key={clinic.id}
              clinicSummary={clinic}
              onEdit={handleOpenEditModal}
              onDelete={handleDeleteClinic}
              isDeleting={deleteClinicMutation.isPending}
            />
          ))}
        </div>
      )}

      {/* Form Modal */}
      <ClinicFormModal
        open={modalOpen}
        clinic={editingClinic}
        onClose={handleCloseModal}
        onSubmit={handleFormSubmit}
        isSubmitting={isSubmitting}
      />
    </PageContainer>
  );
}

export default ClinicsPage;
