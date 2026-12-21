import { z } from 'zod';

export const ApplicationStatus = z.enum([
  'PLANNED',
  'APPLIED',
  'INTERVIEW',
  'OFFER',
  'REJECTED',
  'WITHDRAW',
]);

export const createApplicationSchema = z.object({
  company: z.string().trim().min(1),
  position: z.string().trim().min(1),
  jobUrl: z.string().optional(),
  location: z.string().optional(),
  appliedAt: z.coerce.date().optional(),
  notes: z.string().optional(),
  status: ApplicationStatus.optional(),
});

export const applicationIdSchema = z.object({
  id: z.string().uuid(),
});

export const updateApplicationSchema = createApplicationSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });
