import { Button, Typography } from 'antd';
import {
  CheckCircleFilled,
  CalendarOutlined,
  DashboardOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { AppCard, StatusBadge } from '../../../components/common';
import { formatAppointmentDate, formatAppointmentTimeRange } from '../utils/appointmentTime';

const { Text } = Typography;

function DetailRow({ label, value, isLast = false }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        padding: '10px 0',
        borderBottom: isLast ? 'none' : '1px solid var(--color-border-light)',
      }}
    >
      <Text type="secondary" style={{ fontSize: 13 }}>
        {label}
      </Text>
      <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-text-primary)' }}>
        {value}
      </span>
    </div>
  );
}

/**
 * Success screen, rendered from the AppointmentResponse the booking returned.
 */
export function BookingSuccess({ appointment, onViewAppointments, onBackToDashboard, onFindDoctors }) {
  return (
    <AppCard padding="32px" className="page-enter" style={{ maxWidth: 560, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <CheckCircleFilled style={{ fontSize: 52, color: 'var(--color-success)' }} />
        <h2
          style={{
            margin: '16px 0 4px',
            fontSize: 20,
            fontWeight: 700,
            color: 'var(--color-text-primary)',
          }}
        >
          Appointment Confirmed
        </h2>
        <Text type="secondary" style={{ fontSize: 13 }}>
          Your consultation has been booked. Reference #{appointment.id}
        </Text>
      </div>

      <div style={{ marginBottom: 24 }}>
        <DetailRow label="Doctor" value={appointment.doctorName} />
        <DetailRow label="Clinic" value={appointment.clinicName} />
        <DetailRow label="Consultation Type" value={appointment.consultationType} />
        <DetailRow label="Date" value={formatAppointmentDate(appointment.appointmentStart)} />
        <DetailRow
          label="Time"
          value={formatAppointmentTimeRange(
            appointment.appointmentStart,
            appointment.appointmentEnd
          )}
        />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            paddingTop: 10,
          }}
        >
          <Text type="secondary" style={{ fontSize: 13 }}>
            Status
          </Text>
          <StatusBadge status={appointment.status} />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Button
          type="primary"
          size="large"
          block
          icon={<CalendarOutlined />}
          onClick={onViewAppointments}
          style={{ borderRadius: 'var(--radius-md)', height: 44, fontWeight: 600 }}
        >
          View My Appointments
        </Button>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Button
            block
            icon={<DashboardOutlined />}
            onClick={onBackToDashboard}
            style={{ borderRadius: 'var(--radius-md)', height: 40, flex: 1, minWidth: 160 }}
          >
            Back to Dashboard
          </Button>
          <Button
            block
            icon={<TeamOutlined />}
            onClick={onFindDoctors}
            style={{ borderRadius: 'var(--radius-md)', height: 40, flex: 1, minWidth: 160 }}
          >
            Find More Doctors
          </Button>
        </div>
      </div>
    </AppCard>
  );
}

export default BookingSuccess;
