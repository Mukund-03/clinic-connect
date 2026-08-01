import { Button, Typography } from 'antd';
import { CalendarOutlined, ReloadOutlined, WarningOutlined } from '@ant-design/icons';
import { EmptyState } from '../../../components/common';
import { formatAppointmentDate, formatSlotTime } from '../utils/appointmentTime';

const { Text } = Typography;

function SlotSkeleton() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {Array.from({ length: 12 }).map((_, index) => (
        <div
          key={index}
          className="skeleton-shimmer"
          style={{ width: 96, height: 38, borderRadius: 'var(--radius-md)' }}
        />
      ))}
    </div>
  );
}

/**
 * Renders the backend's slot list verbatim.
 *
 * No slot is generated, merged, or filtered here — SlotGenerationService has
 * already subtracted exceptions, removed booked slots, and dropped past times
 * for today using the server Clock. An empty list simply renders empty; the UI
 * deliberately does not scan ahead for the next available date.
 */
export function SlotPicker({
  slots,
  selectedDate,
  selectedSlot,
  onSelect,
  isLoading,
  isFetching,
  isError,
  onRefresh,
}) {
  if (isLoading) {
    return <SlotSkeleton />;
  }

  if (isError) {
    return (
      <EmptyState
        icon={<WarningOutlined style={{ color: 'var(--color-danger)' }} />}
        title="Could not load slots"
        description="We could not fetch availability for this date."
        action={
          <Button icon={<ReloadOutlined />} onClick={onRefresh} style={{ borderRadius: 'var(--radius-md)' }}>
            Retry
          </Button>
        }
      />
    );
  }

  if (slots.length === 0) {
    return (
      <EmptyState
        icon={<CalendarOutlined />}
        title="No slots available"
        description={`The doctor has no open slots on ${formatAppointmentDate(selectedDate)}. Try another date.`}
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <Text type="secondary" style={{ fontSize: 13 }}>
          {slots.length} slot{slots.length === 1 ? '' : 's'} available on{' '}
          {formatAppointmentDate(selectedDate)}
        </Text>
        <Button
          type="text"
          size="small"
          icon={<ReloadOutlined />}
          loading={isFetching}
          onClick={onRefresh}
          style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}
        >
          Refresh
        </Button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {slots.map((slot) => {
          const isSelected = selectedSlot?.startTime === slot.startTime;

          return (
            <button
              key={slot.startTime}
              type="button"
              onClick={() => onSelect(slot)}
              style={{
                minWidth: 96,
                padding: '9px 14px',
                borderRadius: 'var(--radius-md)',
                border: `1px solid ${isSelected ? 'var(--color-primary)' : 'var(--color-border)'}`,
                background: isSelected ? 'var(--color-primary)' : 'var(--color-surface)',
                color: isSelected ? 'var(--color-surface)' : 'var(--color-text-primary)',
                fontSize: 13,
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all var(--motion-normal) var(--ease-standard)',
              }}
            >
              {formatSlotTime(slot.startTime)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default SlotPicker;
