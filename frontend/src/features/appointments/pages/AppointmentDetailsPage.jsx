import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Modal, Typography, Divider } from 'antd';
import {
  ArrowLeftOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  DollarOutlined,
  EnvironmentOutlined,
  ExperimentOutlined,
  FileTextOutlined,
  IdcardOutlined,
  ReloadOutlined,
  ShopOutlined,
  UserOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';

import {
  AppCard,
  EmptyState,
  PageContainer,
  PageHeader,
  SectionHeader,
  SkeletonCard,
  StatusBadge,
  UserAvatar,
} from '../../../components/common';
import { useAppointmentDetails, useCancelAppointment } from '../hooks/useAppointmentDetails';
import { formatAppointmentDate, formatAppointmentTimeRange } from '../utils/appointmentTime';

const { Text, Paragraph } = Typography;

function InfoItem({ icon, label, children, fullWidth = false }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        gridColumn: fullWidth ? '1 / -1' : 'auto',
      }}
    >
      <span
        style={{
          fontSize: 12,
          fontWeight: 500,
          color: 'var(--color-text-tertiary)',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
        }}
      >
        <span style={{ color: 'var(--color-primary)', fontSize: 13 }}>{icon}</span>
        {label}
      </span>
      <div
        style={{
          fontSize: 14,
          fontWeight: 500,
          color: 'var(--color-text-primary)',
          wordBreak: 'break-word',
        }}
      >
        {children || 'N/A'}
      </div>
    </div>
  );
}

export function AppointmentDetailsPage() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const numericAppointmentId = Number(appointmentId);

  const { appointment, isLoading, isError, refetch } = useAppointmentDetails(numericAppointmentId);
  const cancelMutation = useCancelAppointment();

  const [confirmModalOpen, setConfirmModalOpen] = useState(false);

  const handleConfirmCancel = async () => {
    try {
      await cancelMutation.mutateAsync(numericAppointmentId);
      setConfirmModalOpen(false);
    } catch {
      // Error handling managed by hook / interceptor
    }
  };

  if (isLoading) {
    return (
      <PageContainer>
        <div style={{ marginBottom: 20 }}>
          <Button
            type="text"
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/appointments')}
            style={{
              padding: 0,
              marginBottom: 8,
              color: 'var(--color-text-secondary)',
              fontWeight: 500,
            }}
          >
            Back to My Appointments
          </Button>
          <PageHeader title="Appointment Details" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <SkeletonCard lines={4} showAvatar />
          <SkeletonCard lines={3} />
        </div>
      </PageContainer>
    );
  }

  if (isError || !appointment) {
    return (
      <PageContainer>
        <AppCard padding="48px" style={{ textAlign: 'center', marginTop: 24 }}>
          <EmptyState
            icon={<WarningOutlined style={{ fontSize: 44, color: 'var(--color-danger)' }} />}
            title="Appointment Not Found"
            description="We could not find the requested appointment or you may not have access to view it."
            action={
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                <Button
                  onClick={() => navigate('/appointments')}
                  icon={<ArrowLeftOutlined />}
                  style={{ borderRadius: 'var(--radius-md)' }}
                >
                  Back to My Appointments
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

  const durationMinutes =
    appointment.appointmentStart && appointment.appointmentEnd
      ? dayjs(appointment.appointmentEnd).diff(dayjs(appointment.appointmentStart), 'minute')
      : null;

  const formattedFee =
    appointment.consultationFee != null
      ? `₹${Number(appointment.consultationFee).toLocaleString('en-IN')}`
      : null;

  const isBooked = appointment.status === 'BOOKED';

  return (
    <PageContainer>
      {/* Header with Navigation and Status */}
      <div style={{ marginBottom: 20 }}>
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate('/appointments')}
          style={{
            padding: 0,
            marginBottom: 8,
            color: 'var(--color-text-secondary)',
            fontWeight: 500,
          }}
        >
          Back to My Appointments
        </Button>
        <PageHeader
          title="Appointment Details"
          actions={<StatusBadge status={appointment.status} />}
        />
      </div>

      <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* Main Content Layout: 2 Columns on desktop */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 24,
            alignItems: 'start',
          }}
        >
          {/* Column 1: Doctor & Clinic Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Doctor Info Card */}
            <AppCard padding="24px">
              <SectionHeader title="Doctor & Clinic Information" divider />

              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                <UserAvatar user={appointment.doctorName} size="lg" ring />
                <div>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: 17,
                      fontWeight: 600,
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    {appointment.doctorName}
                  </h3>
                  <Text style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
                    Attending Specialist
                  </Text>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: 16,
                }}
              >
                <InfoItem icon={<ShopOutlined />} label="Clinic Name">
                  {appointment.clinicName}
                </InfoItem>

                <InfoItem icon={<EnvironmentOutlined />} label="Clinic Address" fullWidth>
                  {appointment.clinicAddress || 'Address unavailable'}
                </InfoItem>
              </div>
            </AppCard>

            {/* Consultation Details Card */}
            <AppCard padding="24px">
              <SectionHeader title="Consultation Information" divider />

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: 16,
                }}
              >
                <InfoItem icon={<ExperimentOutlined />} label="Consultation Type">
                  {appointment.consultationType}
                </InfoItem>

                {formattedFee && (
                  <InfoItem icon={<DollarOutlined />} label="Consultation Fee">
                    <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                      {formattedFee}
                    </span>
                  </InfoItem>
                )}
              </div>
            </AppCard>
          </div>

          {/* Column 2: Schedule & Additional Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Appointment Schedule Card */}
            <AppCard padding="24px">
              <SectionHeader title="Schedule & Timing" divider />

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: 16,
                }}
              >
                <InfoItem icon={<CalendarOutlined />} label="Date">
                  {formatAppointmentDate(appointment.appointmentStart)}
                </InfoItem>

                <InfoItem icon={<ClockCircleOutlined />} label="Time">
                  {formatAppointmentTimeRange(
                    appointment.appointmentStart,
                    appointment.appointmentEnd
                  )}
                </InfoItem>

                {durationMinutes && (
                  <InfoItem icon={<ClockCircleOutlined />} label="Duration">
                    {durationMinutes} minutes
                  </InfoItem>
                )}
              </div>
            </AppCard>

            {/* Reference & Notes Card */}
            <AppCard padding="24px">
              <SectionHeader title="Reference & Notes" divider />

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: 16,
                }}
              >
                {/*<InfoItem icon={<IdcardOutlined />} label="Appointment ID">
                  #{appointment.id}
                </InfoItem>*/}

                {appointment.createdAt && (
                  <InfoItem icon={<CalendarOutlined />} label="Booked On">
                    {dayjs(appointment.createdAt).format('D MMM YYYY, hh:mm A')}
                  </InfoItem>
                )}

                {appointment.reasonForVisit && (
                  <InfoItem icon={<FileTextOutlined />} label="Reason for Visit" fullWidth>
                    <Paragraph
                      style={{
                        margin: 0,
                        fontSize: 14,
                        color: 'var(--color-text-primary)',
                        background: 'var(--color-background)',
                        padding: '10px 14px',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border)',
                      }}
                    >
                      {appointment.reasonForVisit}
                    </Paragraph>
                  </InfoItem>
                )}

                {appointment.doctorNotes && (
                  <InfoItem icon={<UserOutlined />} label="Doctor Notes" fullWidth>
                    <Paragraph
                      style={{
                        margin: 0,
                        fontSize: 14,
                        color: 'var(--color-text-primary)',
                        background: 'var(--color-primary-light)',
                        padding: '10px 14px',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border)',
                      }}
                    >
                      {appointment.doctorNotes}
                    </Paragraph>
                  </InfoItem>
                )}
              </div>
            </AppCard>

            {/* Actions Card (only shown when cancel action is applicable) */}
            {isBooked && (
              <AppCard padding="20px 24px">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justify: 'space-between',
                    gap: 16,
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <h4
                      style={{
                        margin: 0,
                        fontSize: 14,
                        fontWeight: 600,
                        color: 'var(--color-text-primary)',
                      }}
                    >
                      Need to make changes?
                    </h4>
                    <Text style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
                      You can cancel this appointment before the scheduled time.
                    </Text>
                  </div>
                  <Button
                    danger
                    icon={<CloseCircleOutlined />}
                    onClick={() => setConfirmModalOpen(true)}
                    style={{ borderRadius: 'var(--radius-md)', fontWeight: 500 }}
                  >
                    Cancel Appointment
                  </Button>
                </div>
              </AppCard>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Modal for Cancellation */}
      <Modal
        open={confirmModalOpen}
        title="Cancel Appointment"
        onOk={handleConfirmCancel}
        onCancel={() => setConfirmModalOpen(false)}
        okText="Yes, Cancel Appointment"
        cancelText="Keep Appointment"
        okButtonProps={{ danger: true, loading: cancelMutation.isPending }}
        centered
        destroyOnClose
      >
        <div style={{ padding: '12px 0 4px' }}>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--color-text-primary)' }}>
            Are you sure you want to cancel your appointment with{' '}
            <strong>{appointment.doctorName}</strong> on{' '}
            <strong>{formatAppointmentDate(appointment.appointmentStart)}</strong> at{' '}
            <strong>
              {formatAppointmentTimeRange(
                appointment.appointmentStart,
                appointment.appointmentEnd
              )}
            </strong>
            ?
          </p>
          <Divider style={{ margin: '14px 0' }} />
          <Text style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
            This action cannot be undone. You will need to rebook if you wish to see the doctor.
          </Text>
        </div>
      </Modal>
    </PageContainer>
  );
}

export default AppointmentDetailsPage;
