import { Button } from 'antd';
import {
  CalendarOutlined,
  TeamOutlined,
  FileTextOutlined,
  HeartOutlined,
  PlusOutlined,
  ThunderboltOutlined,
  SearchOutlined,
  MedicineBoxOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../features/auth/context/AuthContext';
import PageContainer  from '../../components/common/PageContainer';
import PageHeader     from '../../components/common/PageHeader';
import SectionHeader  from '../../components/common/SectionHeader';
import AppCard        from '../../components/common/AppCard';
import StatCard       from '../../components/common/StatCard';
import StatusBadge    from '../../components/common/StatusBadge';
import UserAvatar     from '../../components/common/UserAvatar';
import EmptyState     from '../../components/common/EmptyState';

import QuickActionCard from '../../components/common/QuickActionCard';

/** Recent appointment row */
function AppointmentRow({ doctor, specialty, date, time, status, isLast }) {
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
      <UserAvatar user={{ firstName: doctor.split(' ')[1] ?? 'D', lastName: doctor.split(' ')[2] ?? '' }} size="sm" />
      <div style={{ flex: 1, minWidth: 140 }}>
        <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)' }}>{doctor}</p>
        <p style={{ margin: 0, fontSize: 12, color: 'var(--color-text-tertiary)' }}>{specialty}</p>
      </div>
      <div style={{ textAlign: 'right', minWidth: 80 }}>
        <p style={{ margin: 0, fontSize: 12, color: 'var(--color-text-secondary)', fontWeight: 500 }}>{date}</p>
        <p style={{ margin: 0, fontSize: 11, color: 'var(--color-text-tertiary)' }}>{time}</p>
      </div>
      <StatusBadge status={status} />
    </div>
  );
}

export function PatientDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const stats = [
    { title: 'Upcoming Appointments', value: '1',   icon: <CalendarOutlined />, color: 'blue',   linkText: 'View details', sublabel: 'Next: Tomorrow 10:30 AM' },
    { title: 'Total Appointments',    value: '5',   icon: <FileTextOutlined />, color: 'green',  linkText: 'View history' },
    { title: 'Active Prescriptions',  value: '2',   icon: <MedicineBoxOutlined />, color: 'purple', linkText: 'View all' },
    { title: 'Health Score',          value: '85%', icon: <HeartOutlined />,   color: 'orange', sublabel: 'Good' },
  ];

  const quickActions = [
    { icon: <PlusOutlined />, label: 'Book Appointment', description: 'Schedule a visit', color: 'blue', path: '/appointments' },
    { icon: <SearchOutlined />, label: 'Find Doctors', description: 'Search specialists', color: 'green', path: '/doctors' },
    { icon: <FileTextOutlined />, label: 'View Records', description: 'Medical history', color: 'purple', path: '/records' },
    { icon: <MedicineBoxOutlined />, label: 'My Prescriptions', description: 'Active medications', color: 'orange', path: '/prescriptions' },
  ];

  const recentAppointments = [
    { doctor: 'Dr. James Wilson',  specialty: 'Dermatologist', date: '12 May 2025', time: '02:00 PM', status: 'COMPLETED' },
    { doctor: 'Dr. Sarah Johnson', specialty: 'Cardiologist',  date: '24 May 2025', time: '10:30 AM', status: 'SCHEDULED' },
  ];

  return (
    <PageContainer>
      {/* ── Page Header ─────────────────────────────── */}
      <PageHeader
        title={`Welcome back, ${user?.firstName ?? 'there'}!`}
        emoji="👋"
        subtitle="Here's what's happening with your health today."
        actions={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate('/appointments')}
            style={{ borderRadius: 'var(--radius-md)', fontWeight: 500 }}
          >
            Book Appointment
          </Button>
        }
      />

      {/* ── Stat Cards ──────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        {stats.map((s) => (
          <StatCard key={s.title} {...s} />
        ))}
      </div>

      {/* ── Middle Row ──────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
        {/* Upcoming Appointment */}
        <AppCard>
          <SectionHeader title="Upcoming Appointment" />
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <UserAvatar user={{ firstName: 'Sarah', lastName: 'Johnson' }} size="lg" />
              <div>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: 'var(--color-text-primary)' }}>Dr. Sarah Johnson</p>
                <p style={{ margin: 0, fontSize: 12, color: 'var(--color-text-tertiary)' }}>Cardiologist</p>
              </div>
            </div>
            {[
              { icon: '📅', text: '24 May 2025' },
              { icon: '🕙', text: '10:30 AM'    },
              { icon: '📍', text: 'HealthCare Clinic, New Delhi' },
            ].map(({ icon, text }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 14, flexShrink: 0 }}>{icon}</span>
                <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>{text}</span>
              </div>
            ))}
            <Button
              style={{ borderRadius: 'var(--radius-md)', fontWeight: 500, marginTop: 4, alignSelf: 'flex-start' }}
              onClick={() => navigate('/appointments')}
            >
              View Details
            </Button>
          </div>
        </AppCard>

        {/* Quick Actions */}
        <AppCard>
          <SectionHeader
            title="Quick Actions"
            description="Frequently used features"
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 16 }}>
            {quickActions.map((action) => (
              <QuickActionCard
                key={action.label}
                {...action}
                onClick={() => navigate(action.path)}
              />
            ))}
          </div>
        </AppCard>
      </div>

      {/* ── Recent Appointments ─────────────────────── */}
      <AppCard>
        <SectionHeader
          title="Recent Appointments"
          actions={
            <Button
              type="link"
              onClick={() => navigate('/appointments')}
              style={{ fontSize: 13, fontWeight: 500, padding: 0 }}
            >
              View All →
            </Button>
          }
          divider
        />
        <div style={{ marginTop: 4 }}>
          {recentAppointments.length === 0 ? (
            <EmptyState
              icon={<CalendarOutlined />}
              title="No appointments yet"
              description="Book your first appointment with a doctor."
            />
          ) : (
            recentAppointments.map((appt, i) => (
              <AppointmentRow
                key={appt.doctor}
                {...appt}
                isLast={i === recentAppointments.length - 1}
              />
            ))
          )}
        </div>
      </AppCard>
    </PageContainer>
  );
}

export default PatientDashboard;
