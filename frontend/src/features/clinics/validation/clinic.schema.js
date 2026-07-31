import { z } from 'zod';

export const clinicSchema = z.object({
  name: z
    .string()
    .min(1, 'Clinic name is required')
    .max(150, 'Clinic name must not exceed 150 characters'),
  addressLine1: z
    .string()
    .min(1, 'Address line 1 is required')
    .max(255, 'Address line 1 must not exceed 255 characters'),
  addressLine2: z
    .string()
    .max(255, 'Address line 2 must not exceed 255 characters')
    .nullable()
    .optional()
    .transform((val) => (val === '' ? null : val)),
  city: z
    .string()
    .min(1, 'City is required')
    .max(100, 'City must not exceed 100 characters'),
  state: z
    .string()
    .min(1, 'State is required')
    .max(100, 'State must not exceed 100 characters'),
  pincode: z
    .string()
    .min(1, 'Pincode is required')
    .regex(/^[1-9][0-9]{5}$/, 'Pincode must be a valid Indian pincode (6 digits)'),
  latitude: z
    .preprocess(
      (val) => (val === '' || val === null || val === undefined ? null : Number(val)),
      z
        .number({ invalid_type_error: 'Latitude must be a number' })
        .min(-90, 'Latitude must be greater than or equal to -90')
        .max(90, 'Latitude must be less than or equal to 90')
        .nullable()
        .optional()
    ),
  longitude: z
    .preprocess(
      (val) => (val === '' || val === null || val === undefined ? null : Number(val)),
      z
        .number({ invalid_type_error: 'Longitude must be a number' })
        .min(-180, 'Longitude must be greater than or equal to -180')
        .max(180, 'Longitude must be less than or equal to 180')
        .nullable()
        .optional()
    ),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .regex(
      /^(?:\+91[-\s]?)?[6-9]\d{9}$/,
      'Phone number must be a valid Indian mobile number'
    ),
  description: z
    .string()
    .max(2000, 'Description must not exceed 2000 characters')
    .nullable()
    .optional()
    .transform((val) => (val === '' ? null : val)),
});
