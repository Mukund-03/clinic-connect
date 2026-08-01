import { useParams, useNavigate } from 'react-router-dom';
import { Button, Typography } from 'antd';
import { ArrowLeftOutlined, ShopOutlined, CalendarOutlined, ClockCircleOutlined, ReloadOutlined, UserOutlined } from '@ant-design/icons';
import { PageContainer, AppCard, EmptyState, SectionHeader, SkeletonCard } from '../../../components/common';
import { useDoctorPublicProfile } from '../hooks/useDoctorPublicProfile';
import DoctorProfileHeader from '../components/DoctorProfileHeader';

const { Text } = Typography;

export function DoctorProfilePage() {
  const { doctorId } = useParams();
  const navigate = useNavigate();

  const { doctor, isLoading, isError, refetch } = useDoctorPublicProfile(doctorId);

  const handleBookAppointment = () => {
    navigate(`/doctors/${doctorId}/book`);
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
              title="Practice Locations & Consultations"
              subtitle="Clinics where this doctor practises, with the consultation types and fees offered at each."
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

                    {/* Consultation types offered at this clinic */}
                    <div
                      style={{
                        marginTop: 16,
                        paddingTop: 14,
                        borderTop: '1px solid var(--color-border-light)',
                      }}
                    >
                      <Text
                        type="secondary"
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                        }}
                      >
                        Consultations
                      </Text>

                      {clinic.consultationTypes?.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
                          {clinic.consultationTypes.map((type) => (
                            <div key={type.id}>
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'baseline',
                                  justifyContent: 'space-between',
                                  gap: 12,
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: 14,
                                    fontWeight: 600,
                                    color: 'var(--color-text-primary)',
                                  }}
                                >
                                  {type.name}
                                </span>
                                <span
                                  style={{
                                    fontSize: 15,
                                    fontWeight: 700,
                                    color: 'var(--color-primary)',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  ₹{Number(type.consultationFee).toLocaleString('en-IN')}
                                </span>
                              </div>
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 6,
                                  marginTop: 2,
                                  fontSize: 12,
                                  color: 'var(--color-text-secondary)',
                                }}
                              >
                                <ClockCircleOutlined style={{ color: 'var(--color-primary)' }} />
                                <span>{type.slotDurationMinutes} minutes</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <Text
                          type="secondary"
                          style={{ fontSize: 13, display: 'block', marginTop: 8 }}
                        >
                          No consultation types configured yet.
                        </Text>
                      )}
                    </div>
                  </AppCard>
                ))}
              </div>
            ) : (
              <AppCard padding="24px" style={{ marginTop: 16 }}>
                <Text type="secondary">No clinic locations listed for this doctor.</Text>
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
