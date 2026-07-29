import { Button } from 'antd';
import {
  CalendarOutlined,
  TeamOutlined,
  FileTextOutlined,
  StarOutlined,
  PlusOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuth }    from '../../features/auth/context/AuthContext';
import PageContainer  from '../../components/common/PageContainer';
import PageHeader     from '../../components/common/PageHeader';
import SectionHeader  from '../../components/common/SectionHeader';
import AppCard        from '../../components/common/AppCard';
import StatCard       from '../../components/common/StatCard';
import StatusBadge    from '../../components/common/StatusBadge';
import UserAvatar     from '../../components/common/UserAvatar';
import EmptyState     from '../../components/common/EmptyState';

/** Today's appointment row */
function TodayAppointmentRow({ patient, type, time, status, isLast }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 0',
        borderBottom: isLast ? 'none' : '1px solid var(--color-border-light)',
        flexWrap: 'wrap',
      }}
    >
      <UserAvatar user={{ firstName: patient.split(' ')[0], lastName: patient.split(' ')[1] ?? '' }} size="sm" />
      <div style={{ flex: 1, minWidth: 120 }}>
        <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)' }}>{patient}</p>
        <p style={{ margin: 0, fontSize: 12, color: 'var(--color-text-tertiary)' }}>{type}</p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--color-text-secondary)', fontSize: 12, minWidth: 70 }}>
        <ClockCircleOutlined style={{ fontSize: 11 }} />
        {time}
      </div>
      <StatusBadge status={status} />
    </div>
  );
}

export function DoctorDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const stats = [
    { title: "Today's Appointments", value: '4',   icon: <CalendarOutlined />, color: 'blue',   linkText: 'View schedule',  sublabel: 'Next at 10:00 AM' },
    { title: 'Total Patients',        value: '128', icon: <TeamOutlined />,     color: 'green',  linkText: 'View patients' },
    { title: 'Pending Reviews',       value: '7',   icon: <FileTextOutlined />, color: 'orange', linkText: 'Review now' },
    { title: 'Average Rating',        value: '4.8', icon: <StarOutlined />,     color: 'purple', sublabel: 'Based on 64 reviews' },
  ];

  const todayAppointments = [
    { patient: 'Mukund Baheti',  type: 'General Checkup',   time: '10:00 AM', status: 'CONFIRMED'  },
    { patient: 'Priya Sharma',   type: 'Follow-up Visit',   time: '11:30 AM', status: 'SCHEDULED'  },
    { patient: 'Arjun Mehta',    type: 'Consultation',      time: '02:00 PM', status: 'PENDING'    },
    { patient: 'Anita Desai',    type: 'Routine Checkup',   time: '04:00 PM', status: 'SCHEDULED'  },
  ];

  const pendingItems = [
    { label: 'Lab reports awaiting review', count: 3, color: 'var(--color-warning, #D97706)', bg: 'var(--color-warning-light, #FFFBEB)' },
    { label: 'Prescription renewals',        count: 2, color: 'var(--color-primary)', bg: 'var(--color-primary-light)' },
    { label: 'Patient messages',             count: 5, color: 'var(--color-info, #0891B2)', bg: 'var(--color-info-light, #ECFEFF)' },
  ];

  return (
    <PageContainer>
      {/* ── Page Header ─────────────────────────────── */}
      <PageHeader
        title={`Good morning, Dr. ${user?.lastName ?? 'Doctor'}!`}
        emoji="🩺"
        subtitle="You have 4 appointments scheduled today."
        actions={
          <div style={{ display: 'flex', gap: 8 }}>
            <Button
              onClick={() => navigate('/appointments')}
              style={{ borderRadius: 'var(--radius-md)', fontWeight: 500 }}
            >
              View Schedule
            </Button>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              style={{ borderRadius: 'var(--radius-md)', fontWeight: 500 }}
            >
              Add Patient
            </Button>
          </div>
        }
      />

      {/* ── Stat Cards ──────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        {stats.map((s) => (
          <StatCard key={s.title} {...s} />
        ))}
      </div>

      {/* ── Main Content Row ────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
        {/* Today's Schedule */}
        <AppCard style={{ gridColumn: 'span 1' }}>
          <SectionHeader
            title="Today's Schedule"
            description="Your appointments for today"
            actions={
              <Button type="link" onClick={() => navigate('/appointments')} style={{ fontSize: 13, fontWeight: 500, padding: 0 }}>
                Full Calendar →
              </Button>
            }
            divider
          />
          <div style={{ marginTop: 4 }}>
            {todayAppointments.map((appt, i) => (
              <TodayAppointmentRow
                key={appt.patient}
                {...appt}
                isLast={i === todayAppointments.length - 1}
              />
            ))}
          </div>
        </AppCard>

        {/* Action Items */}
        <AppCard>
          <SectionHeader title="Action Items" description="Needs your attention" divider />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
            {pendingItems.map((item) => (
              <div
                key={item.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  background: item.bg,
                  cursor: 'pointer',
                }}
              >
                <span style={{ fontSize: 13, color: 'var(--color-text-secondary)', fontWeight: 500 }}>{item.label}</span>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: item.color,
                    background: 'var(--color-surface)',
                    width: 26,
                    height: 26,
                    borderRadius: 'var(--radius-pill)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: 'var(--shadow-xs)',
                  }}
                >
                  {item.count}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 16,
              padding: '12px 14px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-border-light)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <CheckCircleOutlined style={{ color: 'var(--color-success)', fontSize: 16 }} />
            <div>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)' }}>All caught up!</p>
              <p style={{ margin: 0, fontSize: 12, color: 'var(--color-text-tertiary)' }}>No urgent items remaining.</p>
            </div>
          </div>
        </AppCard>
      </div>
    </PageContainer>
  );
}

export default DoctorDashboard;
