import { useState } from 'react';
import { Select, Spin, Typography } from 'antd';
import { ShopOutlined, ExperimentOutlined, WarningOutlined } from '@ant-design/icons';
import { PageContainer, PageHeader, AppCard, EmptyState } from '../../../components/common';
import { useDoctorClinics } from '../../clinics/hooks/useClinics';
import { useConsultationTypes } from '../../clinics/hooks/useConsultationTypes';
import { useAvailabilityRules } from '../hooks/useAvailabilityRules';
import { useAvailabilityExceptions } from '../hooks/useAvailabilityExceptions';
import AvailabilityRulesEditor from '../components/AvailabilityRulesEditor';
import AvailabilityExceptionsEditor from '../components/AvailabilityExceptionsEditor';

const { Text } = Typography;

export function AvailabilityPage() {
  const [selectedClinicId, setSelectedClinicId] = useState(null);
  const [selectedConsultationTypeId, setSelectedConsultationTypeId] = useState(null);

  const { clinics, isLoading: isLoadingClinics } = useDoctorClinics();
  
  const { consultationTypes, isLoading: isLoadingTypes } = useConsultationTypes(selectedClinicId);
  
  const { data: rules = [], isLoading: isLoadingRules } = useAvailabilityRules(selectedClinicId);
  const { data: exceptions = [], isLoading: isLoadingExceptions } = useAvailabilityExceptions(selectedClinicId);

  const handleClinicChange = (clinicId) => {
    setSelectedClinicId(clinicId);
    setSelectedConsultationTypeId(null); // Reset consultation type when clinic changes
  };

  const filteredRules = rules.filter(r => r.consultationTypeId === selectedConsultationTypeId);
  const filteredExceptions = exceptions.filter(e => e.consultationTypeId === selectedConsultationTypeId);

  const isLoadingData = isLoadingRules || isLoadingExceptions;

  return (
    <PageContainer>
      <PageHeader
        title="Availability Management"
        subtitle="Configure your working hours and manage exceptions for your consultation types."
      />

      <AppCard style={{ marginBottom: 32 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          {/* Clinic Selector */}
          <div>
            <Text style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Select Clinic</Text>
            <Select
              size="large"
              style={{ width: '100%', borderRadius: 'var(--radius-md)' }}
              placeholder="Choose a clinic..."
              value={selectedClinicId}
              onChange={handleClinicChange}
              loading={isLoadingClinics}
              suffixIcon={<ShopOutlined />}
              options={clinics.map((c) => ({ label: c.name, value: c.id }))}
            />
          </div>

          {/* Consultation Type Selector */}
          <div>
            <Text style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Select Consultation Type</Text>
            <Select
              size="large"
              style={{ width: '100%', borderRadius: 'var(--radius-md)' }}
              placeholder="Choose a consultation type..."
              value={selectedConsultationTypeId}
              onChange={setSelectedConsultationTypeId}
              disabled={!selectedClinicId}
              loading={isLoadingTypes}
              suffixIcon={<ExperimentOutlined />}
              options={consultationTypes.map((t) => ({ label: `${t.name} (${t.slotDurationMinutes} mins)`, value: t.id }))}
            />
          </div>
        </div>
      </AppCard>

      {!selectedClinicId && (
        <AppCard padding="60px" style={{ textAlign: 'center', minHeight: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <EmptyState
            icon={<ShopOutlined style={{ fontSize: 48, color: 'var(--color-primary)' }} />}
            title="Select a Clinic"
            description="Please select a clinic from the dropdown above to manage your availability."
          />
        </AppCard>
      )}

      {selectedClinicId && !selectedConsultationTypeId && (
        <AppCard padding="60px" style={{ textAlign: 'center', minHeight: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {consultationTypes.length === 0 && !isLoadingTypes ? (
            <EmptyState
              icon={<WarningOutlined style={{ fontSize: 48, color: 'var(--color-warning)' }} />}
              title="No Consultation Types"
              description="This clinic does not have any consultation types configured yet. Please configure them in the Clinics section first."
            />
          ) : (
            <EmptyState
              icon={<ExperimentOutlined style={{ fontSize: 48, color: 'var(--color-primary)' }} />}
              title="Select a Consultation Type"
              description="Please select a consultation type to configure its schedule."
            />
          )}
        </AppCard>
      )}

      {selectedClinicId && selectedConsultationTypeId && (
        <div className="page-enter">
          {isLoadingData ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <Spin size="large" />
            </div>
          ) : (
            <>
              {/* Weekly Rules Section */}
              <div style={{ marginBottom: 48 }}>
                <div style={{ marginBottom: 24 }}>
                  <h2 style={{ fontSize: 20, fontWeight: 600, margin: 0, color: 'var(--color-text-primary)' }}>Weekly Schedule</h2>
                  <p style={{ margin: '4px 0 0 0', color: 'var(--color-text-secondary)', fontSize: 14 }}>
                    Define your standard working hours for this consultation type.
                  </p>
                </div>
                <AvailabilityRulesEditor
                  rules={filteredRules}
                  clinicId={selectedClinicId}
                  consultationTypeId={selectedConsultationTypeId}
                />
              </div>

              {/* Exceptions Section */}
              <div>
                <AvailabilityExceptionsEditor
                  exceptions={filteredExceptions}
                  clinicId={selectedClinicId}
                  consultationTypeId={selectedConsultationTypeId}
                />
              </div>
            </>
          )}
        </div>
      )}
    </PageContainer>
  );
}

export default AvailabilityPage;
