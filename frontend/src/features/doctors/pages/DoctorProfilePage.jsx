import { useParams, useNavigate } from 'react-router-dom';
import { Button, message, Typography } from 'antd';
import { ArrowLeftOutlined, ShopOutlined, CalendarOutlined, ClockCircleOutlined, ReloadOutlined, UserOutlined } from '@ant-design/icons';
import { PageContainer, PageHeader, AppCard, EmptyState, SectionHeader, SkeletonCard } from '../../../components/common';
import { useDoctorPublicProfile } from '../hooks/useDoctorPublicProfile';
import DoctorProfileHeader from '../components/DoctorProfileHeader';

const { Text } = Typography;

export function DoctorProfilePage() {
  const { doctorId } = useParams();
  const navigate = useNavigate();

  const { doctor, isLoading, isError, refetch } = useDoctorPublicProfile(doctorId);

  const handleBookAppointment = () => {
    message.info('Appointment booking will be available in the upcoming update!');
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <PageContainer>
      {/* Back Button and Page Header */}
      <div style={{ marginBottom: 16 }}>
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={handleBack}
          style={{ paddingLeft: 0, color: 'var(--color-text-secondary)', fontWeight: 500 }}
        >
          Back to Doctor Directory
        </Button>
      </div>

      {/* Skeleton Loading State */}
      {isLoading && (
        <div>
          <AppCard style={{ marginBottom: 24 }}>
            <SkeletonCard rows={3} />
          </AppCard>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <AppCard><SkeletonCard rows={3} /></AppCard>
            <AppCard><SkeletonCard rows={3} /></AppCard>
          </div>
        </div>
      )}

      {/* Error State */}
      {isError && !isLoading && (
        <AppCard padding="40px" style={{ textAlign: 'center' }}>
          <EmptyState
            icon={<UserOutlined style={{ fontSize: 40, color: 'var(--color-danger)' }} />}
            title="Doctor Profile Not Found"
            description="We could not retrieve the details for this doctor profile."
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

      {/* Profile Details Content */}
      {!isLoading && !isError && doctor && (
        <div className="page-enter">
          {/* Header Component */}
          <DoctorProfileHeader
            name={doctor.name}
            qualifications={doctor.qualifications}
            specializations={doctor.specializations}
          />

          {/* Practice Locations / Clinics Section */}
          <div style={{ marginBottom: 32 }}>
            <SectionHeader
              title="Practice Locations"
              subtitle="Clinics and healthcare centers where this doctor conducts consultations."
            />
            {doctor.clinics?.length > 0 ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                  gap: 20,
                  marginTop: 16,
                }}
              >
                {doctor.clinics.map((clinic) => (
                  <AppCard
                    key={clinic.clinicId}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 8 }}>
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 'var(--radius-md)',
                          background: 'var(--color-primary-light)',
                          color: 'var(--color-primary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 18,
                          flexShrink: 0,
                        }}
                      >
                        <ShopOutlined />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h4
                          style={{
                            margin: 0,
                            fontSize: 16,
                            fontWeight: 600,
                            color: 'var(--color-text-primary)',
                          }}
                        >
                          {clinic.clinicName}
                        </h4>
                      </div>
                    </div>
                    {clinic.address && (
                      <Text
                        type="secondary"
                        style={{
                          fontSize: 13,
                          lineHeight: 1.5,
                          marginTop: 4,
                          display: 'block',
                        }}
                      >
                        {clinic.address}
                      </Text>
                    )}
                  </AppCard>
                ))}
              </div>
            ) : (
              <AppCard padding="24px" style={{ marginTop: 16 }}>
                <Text type="secondary">No clinic locations listed for this doctor.</Text>
              </AppCard>
            )}
          </div>

          {/* Consultation Types Section */}
          <div style={{ marginBottom: 40 }}>
            <SectionHeader
              title="Consultation Types & Fees"
              subtitle="Available consultation services, slot durations, and fee structures."
            />
            {doctor.consultationTypes?.length > 0 ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: 20,
                  marginTop: 16,
                }}
              >
                {doctor.consultationTypes.map((type) => (
                  <AppCard
                    key={type.id}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      height: '100%',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                        <h4 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: 'var(--color-text-primary)' }}>
                          {type.name}
                        </h4>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 8 }}>
                        <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-primary)' }}>
                          ₹{Number(type.consultationFee).toLocaleString('en-IN')}
                        </span>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          per consultation
                        </Text>
                      </div>
                    </div>

                    <div
                      style={{
                        paddingTop: 12,
                        marginTop: 12,
                        borderTop: '1px solid var(--color-border-light)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        color: 'var(--color-text-secondary)',
                        fontSize: 13,
                      }}
                    >
                      <ClockCircleOutlined style={{ color: 'var(--color-primary)' }} />
                      <span>{type.slotDurationMinutes} minutes duration</span>
                    </div>
                  </AppCard>
                ))}
              </div>
            ) : (
              <AppCard padding="24px" style={{ marginTop: 16 }}>
                <Text type="secondary">No consultation types listed for this doctor.</Text>
              </AppCard>
            )}
          </div>

          {/* Bottom Action Footer */}
          <AppCard
            padding="20px 24px"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 16,
              background: 'var(--color-surface)',
            }}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: 16, color: 'var(--color-text-primary)' }}>
                Ready to consult with {doctor.name}?
              </div>
              <Text type="secondary" style={{ fontSize: 13 }}>
                Book an in-clinic or online consultation slot.
              </Text>
            </div>
            <Button
              type="primary"
              size="large"
              icon={<CalendarOutlined />}
              onClick={handleBookAppointment}
              style={{
                borderRadius: 'var(--radius-md)',
                height: 44,
                paddingInline: 28,
                fontWeight: 600,
              }}
            >
              Book Appointment
            </Button>
          </AppCard>
        </div>
      )}
    </PageContainer>
  );
}

export default DoctorProfilePage;
