import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Tabs } from 'antd';
import { CalendarOutlined, ReloadOutlined, SearchOutlined, WarningOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import {
  AppCard,
  EmptyState,
  PageContainer,
  PageHeader,
  SkeletonCard,
} from '../../../components/common';
import { useMyAppointments } from '../hooks/useMyAppointments';
import AppointmentCard from '../components/AppointmentCard';

/**
 * Display-only split. The backend returns a single list sorted by start date
 * descending and exposes no grouping, so "upcoming" is derived here purely for
 * presentation: still BOOKED and yet to start.
 */
function partitionAppointments(appointments) {
  const now = dayjs();

  const upcoming = appointments
    .filter(
      (appointment) =>
        appointment.status === 'BOOKED' && dayjs(appointment.appointmentStart).isAfter(now)
    )
    .sort((a, b) => dayjs(a.appointmentStart).valueOf() - dayjs(b.appointmentStart).valueOf());

  const past = appointments
    .filter(
      (appointment) =>
        !(appointment.status === 'BOOKED' && dayjs(appointment.appointmentStart).isAfter(now))
    )
    .sort((a, b) => dayjs(b.appointmentStart).valueOf() - dayjs(a.appointmentStart).valueOf());

  return { upcoming, past };
}

function AppointmentList({ appointments, emptyTitle, emptyDescription, emptyAction }) {
  if (appointments.length === 0) {
    return (
      <AppCard padding="24px">
        <EmptyState
          icon={<CalendarOutlined />}
          title={emptyTitle}
          description={emptyDescription}
          action={emptyAction}
        />
      </AppCard>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {appointments.map((appointment) => (
        <AppointmentCard key={appointment.id} appointment={appointment} />
      ))}
    </div>
  );
}

export function MyAppointmentsPage() {
  const navigate = useNavigate();
  const { appointments, isLoading, isError, refetch } = useMyAppointments();

  const { upcoming, past } = useMemo(
    () => partitionAppointments(appointments),
    [appointments]
  );

  const findDoctorsButton = (
    <Button
      type="primary"
      icon={<SearchOutlined />}
      onClick={() => navigate('/doctors')}
      style={{ borderRadius: 'var(--radius-md)', fontWeight: 500 }}
    >
      Find Doctors
    </Button>
  );

  return (
    <PageContainer>
      <PageHeader
        title="My Appointments"
        subtitle="Track your upcoming consultations and review past visits."
        actions={findDoctorsButton}
      />

      {isLoading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {Array.from({ length: 3 }).map((_, index) => (
            <SkeletonCard key={index} lines={2} showAvatar />
          ))}
        </div>
      )}

      {isError && !isLoading && (
        <AppCard padding="40px" style={{ textAlign: 'center' }}>
          <EmptyState
            icon={<WarningOutlined style={{ fontSize: 40, color: 'var(--color-danger)' }} />}
            title="Could not load appointments"
            description="We could not retrieve your appointments right now."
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

      {!isLoading && !isError && (
        <div className="page-enter">
          <Tabs
            defaultActiveKey="upcoming"
            items={[
              {
                key: 'upcoming',
                label: `Upcoming (${upcoming.length})`,
                children: (
                  <AppointmentList
                    appointments={upcoming}
                    emptyTitle="No upcoming appointments"
                    emptyDescription="Book a consultation to see it listed here."
                    emptyAction={findDoctorsButton}
                  />
                ),
              },
              {
                key: 'past',
                label: `Past (${past.length})`,
                children: (
                  <AppointmentList
                    appointments={past}
                    emptyTitle="No past appointments"
                    emptyDescription="Completed, cancelled, and missed appointments will appear here."
                  />
                ),
              },
            ]}
          />
        </div>
      )}
    </PageContainer>
  );
}

export default MyAppointmentsPage;
