import dayjs from 'dayjs';

/**
 * Date/time helpers for the booking flow.
 *
 * These are string-formatting helpers only. Slot boundaries, availability
 * merging, and past-slot filtering all happen in the backend's
 * SlotGenerationService — nothing here derives or validates a slot.
 *
 * Never use toISOString(): it converts to UTC and shifts the wall-clock time
 * the doctor configured. The backend speaks LocalDate/LocalTime/LocalDateTime,
 * which carry no zone, so every value below stays in local time.
 */

/** MVP booking horizon. Frontend-only UI cap — the backend imposes no limit. */
export const BOOKING_WINDOW_DAYS = 30;

/** dayjs -> "YYYY-MM-DD", the format the available-slots endpoint expects. */
export function formatDateParam(date) {
  return dayjs(date).format('YYYY-MM-DD');
}

/**
 * Combine a date and a slot's start time into a LocalDateTime string.
 *
 *   ("2026-08-05", "10:30")     -> "2026-08-05T10:30:00"
 *   ("2026-08-05", "10:30:00")  -> "2026-08-05T10:30:00"
 *
 * Jackson serialises LocalTime via ISO_LOCAL_TIME, which omits ":ss" when
 * seconds are zero, so both shapes arrive from the API.
 */
export function buildAppointmentStart(dateStr, startTime) {
  return dayjs(`${dateStr}T${startTime}`).format('YYYY-MM-DDTHH:mm:00');
}

/** "10:30:00" -> "10:30 AM" */
export function formatSlotTime(time) {
  return dayjs(`1970-01-01T${time}`).format('hh:mm A');
}

/** "2026-08-05T10:30:00" -> "10:30 AM" */
export function formatDateTimeAsTime(dateTime) {
  return dayjs(dateTime).format('hh:mm A');
}

/** "2026-08-05" | "2026-08-05T10:30:00" -> "Wed, 5 Aug 2026" */
export function formatAppointmentDate(date) {
  return dayjs(date).format('ddd, D MMM YYYY');
}

/** Inclusive slot range label, e.g. "10:30 AM – 10:45 AM". */
export function formatSlotRange(startTime, endTime) {
  return `${formatSlotTime(startTime)} – ${formatSlotTime(endTime)}`;
}

/** Same, for the LocalDateTime pair returned on an appointment. */
export function formatAppointmentTimeRange(start, end) {
  return `${formatDateTimeAsTime(start)} – ${formatDateTimeAsTime(end)}`;
}

/** Chip strip source: the next `count` days starting today. */
export function buildDateStrip(count = 7) {
  const today = dayjs().startOf('day');

  return Array.from({ length: count }, (_, index) => {
    const date = today.add(index, 'day');
    return {
      value: date.format('YYYY-MM-DD'),
      dayLabel: index === 0 ? 'Today' : date.format('ddd'),
      dateLabel: date.format('D MMM'),
    };
  });
}

/** True when the date falls outside the bookable window (UI guard only). */
export function isOutsideBookingWindow(date) {
  const day = dayjs(date).startOf('day');
  const today = dayjs().startOf('day');

  return day.isBefore(today) || day.isAfter(today.add(BOOKING_WINDOW_DAYS, 'day'));
}
