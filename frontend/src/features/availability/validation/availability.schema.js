import { z } from 'zod';
import dayjs from 'dayjs';

export const availabilityRuleSchema = z.object({
  consultationTypeId: z.number({ required_error: 'Consultation type is required' }),
  dayOfWeek: z.string({ required_error: 'Day of week is required' }),
  startTime: z.string({ required_error: 'Start time is required' }),
  endTime: z.string({ required_error: 'End time is required' }),
}).refine(
  (data) => {
    if (!data.startTime || !data.endTime) return true; // Let the individual field validation handle this
    const start = dayjs(`1970-01-01T${data.startTime}`);
    const end = dayjs(`1970-01-01T${data.endTime}`);
    return start.isBefore(end);
  },
  {
    message: 'End time must be after start time',
    path: ['endTime'],
  }
);

export const availabilityExceptionSchema = z.object({
  consultationTypeId: z.number({ required_error: 'Consultation type is required' }),
  type: z.enum(['AVAILABLE', 'UNAVAILABLE'], { required_error: 'Type is required' }),
  startDateTime: z.string({ required_error: 'Start date/time is required' }),
  endDateTime: z.string({ required_error: 'End date/time is required' }),
  reason: z.string().max(2000, 'Reason must not exceed 2000 characters').optional().nullable(),
}).refine(
  (data) => {
    if (!data.startDateTime || !data.endDateTime) return true;
    const start = dayjs(data.startDateTime);
    const end = dayjs(data.endDateTime);
    return start.isBefore(end);
  },
  {
    message: 'End date/time must be after start date/time',
    path: ['endDateTime'],
  }
);
