import { useNavigate } from 'react-router-dom';
import { Button, Typography } from 'antd';
import {
  CalendarOutlined,
  ClockCircleOutlined,
  ExperimentOutlined,
  RightOutlined,
  ShopOutlined,
} from '@ant-design/icons';
import { AppCard, StatusBadge, UserAvatar } from '../../../components/common';
import { formatAppointmentDate, formatAppointmentTimeRange } from '../utils/appointmentTime';

const { Text } = Typography;

function MetaItem({ icon, children }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        fontSize: 13,
        color: 'var(--color-text-secondary)',
        minWidth: 0,
      }}
    >
      <span style={{ color: 'var(--color-text-tertiary)', flexShrink: 0, display: 'flex' }}>
        {icon}
      </span>
      <Text
        style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}
        ellipsis={{ tooltip: children }}
      >
        {children}
      </Text>
    </div>
  );
}

/** One row in the patient's appointment list (AppointmentSummaryResponse). */
export function AppointmentCard({ appointment }) {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/appointments/${appointment.id}`);
  };

  return (
    <AppCard
      padding="18px 20px"
      hoverable
      onClick={handleNavigate}
      style={{ cursor: 'pointer' }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap' }}>
        <UserAvatar user={appointment.doctorName} size="md" />

        <div style={{ flex: 1, minWidth: 200 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              flexWrap: 'wrap',
              marginBottom: 10,
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: 15,
                fontWeight: 600,
                color: 'var(--color-text-primary)',
              }}
            >
              {appointment.doctorName}
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <StatusBadge status={appointment.status} />
              <Button
                type="text"
                size="small"
                icon={<RightOutlined style={{ fontSize: 12 }} />}
                onClick={(e) => {
                  e.stopPropagation();
                  handleNavigate();
                }}
                style={{
                  color: 'var(--color-primary)',
                  fontWeight: 500,
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                View Details
              </Button>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: 8,
            }}
          >
            <MetaItem icon={<ShopOutlined />}>{appointment.clinicName}</MetaItem>
            <MetaItem icon={<ExperimentOutlined />}>{appointment.consultationType}</MetaItem>
            <MetaItem icon={<CalendarOutlined />}>
              {formatAppointmentDate(appointment.appointmentStart)}
            </MetaItem>
            <MetaItem icon={<ClockCircleOutlined />}>
              {formatAppointmentTimeRange(
                appointment.appointmentStart,
                appointment.appointmentEnd
              )}
            </MetaItem>
          </div>
        </div>
      </div>
    </AppCard>
  );
}

export default AppointmentCard;

