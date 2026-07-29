import { z } from 'zod';

export const doctorProfileSchema = z.object({
  firstName: z
    .string()
    .min(1, 'First name is required')
    .max(100, 'First name must not exceed 100 characters'),
  lastName: z
    .string()
    .min(1, 'Last name is required')
    .max(100, 'Last name must not exceed 100 characters'),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .regex(
      /^(?:\+91[-\s]?)?[6-9]\d{9}$/,
      'Phone number must be a valid Indian mobile number'
    ),
  experienceYears: z
    .number({ invalid_type_error: 'Experience years must be a number' })
    .min(0, 'Experience years must be non-negative')
    .max(100, 'Experience years cannot exceed 100')
    .nullable()
    .optional(),
  bio: z
    .string()
    .max(2000, 'Bio must not exceed 2000 characters')
    .nullable()
    .optional(),
});
