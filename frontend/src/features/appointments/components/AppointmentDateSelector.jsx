import { DatePicker, Typography } from 'antd';
import dayjs from 'dayjs';
import {
  BOOKING_WINDOW_DAYS,
  buildDateStrip,
  formatDateParam,
  isOutsideBookingWindow,
} from '../utils/appointmentTime';

const { Text } = Typography;

/**
 * Date selection only — picking a date triggers a fresh slot request.
 * The 30-day window is a product-side UI cap; the backend has no horizon.
 */
export function AppointmentDateSelector({ selectedDate, onSelect }) {
  // Rebuilt each render so "Today" stays correct if the tab is left open overnight.
  const dateStrip = buildDateStrip(7);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {dateStrip.map((day) => {
          const isSelected = day.value === selectedDate;

          return (
            <button
              key={day.value}
              type="button"
              onClick={() => onSelect(day.value)}
              style={{
                minWidth: 72,
                padding: '8px 12px',
                borderRadius: 'var(--radius-md)',
                border: `1px solid ${isSelected ? 'var(--color-primary)' : 'var(--color-border)'}`,
                background: isSelected ? 'var(--color-primary)' : 'var(--color-surface)',
                color: isSelected ? 'var(--color-surface)' : 'var(--color-text-primary)',
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'all var(--motion-normal) var(--ease-standard)',
              }}
            >
              <span style={{ display: 'block', fontSize: 12, fontWeight: 600 }}>
                {day.dayLabel}
              </span>
              <span
                style={{
                  display: 'block',
                  fontSize: 11,
                  marginTop: 2,
                  color: isSelected ? 'var(--color-surface)' : 'var(--color-text-tertiary)',
                }}
              >
                {day.dateLabel}
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <Text type="secondary" style={{ fontSize: 13 }}>
          Or pick another date
        </Text>
        <DatePicker
          value={selectedDate ? dayjs(selectedDate) : null}
          onChange={(date) => onSelect(date ? formatDateParam(date) : null)}
          disabledDate={(current) => current && isOutsideBookingWindow(current)}
          format="ddd, D MMM YYYY"
          allowClear={false}
          style={{ borderRadius: 'var(--radius-md)', minWidth: 200 }}
        />
        <Text type="secondary" style={{ fontSize: 12 }}>
          Bookings open for the next {BOOKING_WINDOW_DAYS} days
        </Text>
      </div>
    </div>
  );
}

export default AppointmentDateSelector;
