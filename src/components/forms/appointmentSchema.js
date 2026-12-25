import { z } from 'zod'

export const appointmentSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(100, 'Name must be 100 characters or fewer.'),
  phone: z.string().trim().regex(/^[+]?[\d\s()-]{8,18}$/, 'Enter a valid phone number.'),
  email: z.string().trim().pipe(z.union([z.literal(''), z.email('Enter a valid email address.')])),
  date: z.string().min(1, 'Choose a preferred date.').refine((value) => value >= new Date().toISOString().slice(0, 10), 'Choose today or a future date.'),
  time: z.string().min(1, 'Choose a preferred time.'),
  reason: z.string().trim().min(1, 'Please choose a reason for your visit.'),
  message: z.string().trim().max(1000, 'Message must be 1,000 characters or fewer.'),
  consent: z.literal(true, { error: 'Please agree to the privacy notice to continue.' }),
})
