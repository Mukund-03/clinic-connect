import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from 'antd';
import {
  ArrowLeftOutlined,
  PlusOutlined,
  ShopOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import {
  PageContainer,
  PageHeader,
  LoadingState,
  EmptyState,
  AppCard,
  SectionHeader,
  SkeletonCard,
} from '../../../components/common';
import { useClinicDetail, useUpdateClinic, useDeleteClinic } from '../hooks/useClinics';
import {
  useConsultationTypes,
  useCreateConsultationType,
  useUpdateConsultationType,
  useDeleteConsultationType,
} from '../hooks/useConsultationTypes';

import ClinicInfoSection from '../components/ClinicInfoSection';
import ClinicFormModal from '../components/ClinicFormModal';
import ConsultationTypeCard from '../components/ConsultationTypeCard';
import ConsultationTypeFormModal from '../components/ConsultationTypeFormModal';
import ClinicPhotosSection from '../components/ClinicPhotosSection';

export function ClinicDetailsPage() {
  const { clinicId } = useParams();
  const navigate = useNavigate();
  const numericClinicId = Number(clinicId);

  // Clinic detail hook
  const { clinic, isLoading, isError, refetch } = useClinicDetail(numericClinicId);
  const updateClinicMutation = useUpdateClinic();
  const deleteClinicMutation = useDeleteClinic();

  // Consultation types hooks
  const {
    consultationTypes,
    isLoading: isTypesLoading,
    isError: isTypesError,
    refetch: refetchTypes,
  } = useConsultationTypes(numericClinicId);

  const createTypeMutation = useCreateConsultationType();
  const updateTypeMutation = useUpdateConsultationType();
  const deleteTypeMutation = useDeleteConsultationType();

  // Clinic Modal state
  const [clinicModalOpen, setClinicModalOpen] = useState(false);

  // Consultation Type Modal state
  const [typeModalOpen, setTypeModalOpen] = useState(false);
  const [editingType, setEditingType] = useState(null);

  // Handlers for Clinic Edit
  const handleUpdateClinicSubmit = async (payload) => {
    await updateClinicMutation.mutateAsync({
      clinicId: numericClinicId,
      payload,
    });
  };

  const handleDeleteClinic = async () => {
    await deleteClinicMutation.mutateAsync(numericClinicId);
    navigate('/doctor/clinics');
  };

  // Handlers for Consultation Types
  const handleOpenCreateTypeModal = () => {
    setEditingType(null);
    setTypeModalOpen(true);
  };

  const handleOpenEditTypeModal = (item) => {
    setEditingType(item);
    setTypeModalOpen(true);
  };

  const handleCloseTypeModal = () => {
    setTypeModalOpen(false);
    setEditingType(null);
  };

  const handleTypeSubmit = async (payload) => {
    if (editingType) {
      await updateTypeMutation.mutateAsync({
        consultationTypeId: editingType.id,
        clinicId: numericClinicId,
        payload,
      });
    } else {
      await createTypeMutation.mutateAsync({
        clinicId: numericClinicId,
        payload,
      });
    }
  };

  const handleDeleteType = async (typeId) => {
    await deleteTypeMutation.mutateAsync({
      consultationTypeId: typeId,
      clinicId: numericClinicId,
    });
  };

  if (isLoading) {
    return (
      <PageContainer>
        <LoadingState message="Loading clinic details..." fullPage />
      </PageContainer>
    );
  }

  if (isError || !clinic) {
    return (
      <PageContainer>
        <AppCard padding="48px" style={{ textAlign: 'center', marginTop: 24 }}>
          <EmptyState
            icon={<ShopOutlined style={{ fontSize: 48, color: 'var(--color-danger)' }} />}
            title="Clinic Not Found"
            description="We could not find the requested clinic or you may not have permission to view it."
            action={
              <div style={{ display: 'flex', gap: 12 }}>
                <Button
                  onClick={() => navigate('/doctor/clinics')}
                  icon={<ArrowLeftOutlined />}
                  style={{ borderRadius: 'var(--radius-md)' }}
                >
                  Back to Clinics
                </Button>
                <Button
                  type="primary"
                  icon={<ReloadOutlined />}
                  onClick={() => refetch()}
                  style={{ borderRadius: 'var(--radius-md)' }}
                >
                  Retry
                </Button>
              </div>
            }
          />
        </AppCard>
      </PageContainer>
    );
  }

  const subtitleLocation = [clinic.city, clinic.state].filter(Boolean).join(', ');

  return (
    <PageContainer>
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate('/doctor/clinics')}
          style={{
            padding: 0,
            marginBottom: 8,
            color: 'var(--color-text-secondary)',
            fontWeight: 500,
          }}
        >
          Back to Clinics
        </Button>
        <PageHeader
          title={clinic.name}
          subtitle={subtitleLocation ? `Location: ${subtitleLocation}` : 'Clinic Details'}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {/* 1. Clinic Information */}
        <ClinicInfoSection
          clinic={clinic}
          onEdit={() => setClinicModalOpen(true)}
          onDelete={handleDeleteClinic}
          isDeleting={deleteClinicMutation.isPending}
        />

        {/* 2. Consultation Types */}
        <AppCard padding="24px">
          <SectionHeader
            title="Consultation Types"
            description="Manage consultation offerings, fees, and appointment slot durations for this clinic"
            divider
            actions={
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleOpenCreateTypeModal}
                style={{ borderRadius: 'var(--radius-md)' }}
              >
                Add Consultation Type
              </Button>
            }
          />

          {isTypesLoading && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: 16,
                marginTop: 20,
              }}
            >
              <SkeletonCard rows={2} />
              <SkeletonCard rows={2} />
            </div>
          )}

          {!isTypesLoading && isTypesError && (
            <div style={{ padding: '24px 0', textAlign: 'center' }}>
              <p style={{ color: 'var(--color-danger)', margin: '0 0 12px' }}>
                Failed to load consultation types.
              </p>
              <Button
                size="small"
                onClick={() => refetchTypes()}
                icon={<ReloadOutlined />}
                style={{ borderRadius: 'var(--radius-md)' }}
              >
                Retry
              </Button>
            </div>
          )}

          {!isTypesLoading && !isTypesError && consultationTypes.length === 0 && (
            <div style={{ padding: '32px 0' }}>
              <EmptyState
                icon={
                  <ShopOutlined
                    style={{ fontSize: 36, color: 'var(--color-text-tertiary)' }}
                  />
                }
                title="No Consultation Types Configured"
                description="Add consultation types (e.g. General Consultation, Follow-up) with specific fees and durations."
                action={
                  <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={handleOpenCreateTypeModal}
                    style={{ borderRadius: 'var(--radius-md)' }}
                  >
                    Add First Consultation Type
                  </Button>
                }
              />
            </div>
          )}

          {!isTypesLoading && !isTypesError && consultationTypes.length > 0 && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: 16,
                marginTop: 20,
              }}
            >
              {consultationTypes.map((item) => (
                <ConsultationTypeCard
                  key={item.id}
                  item={item}
                  onEdit={handleOpenEditTypeModal}
                  onDelete={handleDeleteType}
                  isDeleting={deleteTypeMutation.isPending}
                />
              ))}
            </div>
          )}
        </AppCard>

        {/* 3. Photos */}
        <ClinicPhotosSection photos={[]} />
      </div>

      {/* Edit Clinic Modal */}
      <ClinicFormModal
        open={clinicModalOpen}
        clinic={clinic}
        onClose={() => setClinicModalOpen(false)}
        onSubmit={handleUpdateClinicSubmit}
        isSubmitting={updateClinicMutation.isPending}
      />

      {/* Consultation Type Form Modal */}
      <ConsultationTypeFormModal
        open={typeModalOpen}
        consultationType={editingType}
        onClose={handleCloseTypeModal}
        onSubmit={handleTypeSubmit}
        isSubmitting={createTypeMutation.isPending || updateTypeMutation.isPending}
      />
    </PageContainer>
  );
}

export default ClinicDetailsPage;
