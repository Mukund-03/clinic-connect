import { z } from 'zod';

export const consultationTypeSchema = z.object({
  name: z
    .string()
    .min(1, 'Consultation type name is required')
    .max(100, 'Consultation type name must not exceed 100 characters'),
  fee: z
    .preprocess(
      (val) => (val === '' || val === null || val === undefined ? undefined : Number(val)),
      z
        .number({ required_error: 'Fee is required', invalid_type_error: 'Fee must be a number' })
        .min(0, 'Fee must be greater than or equal to 0')
    ),
  slotDurationMinutes: z
    .preprocess(
      (val) => (val === '' || val === null || val === undefined ? undefined : Number(val)),
      z
        .number({ required_error: 'Slot duration is required', invalid_type_error: 'Slot duration must be a number' })
        .int('Slot duration must be a whole number')
        .positive('Slot duration must be greater than 0')
    ),
  description: z
    .string()
    .max(2000, 'Description must not exceed 2000 characters')
    .nullable()
    .optional()
    .transform((val) => (val === '' ? null : val)),
});
