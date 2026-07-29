import { z } from 'zod';

export const patientProfileSchema = z.object({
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
  dateOfBirth: z
    .string()
    .nullable()
    .optional(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER'], {
    required_error: 'Gender is required',
    invalid_type_error: 'Gender is required',
  }),
});
