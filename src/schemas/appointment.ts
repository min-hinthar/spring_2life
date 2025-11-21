import { z } from "zod";

export const AppointmentCreateSchema = z.object({
  userId: z.string().uuid(),
  providerId: z.string().uuid(),
  appointmentTypeId: z.string().uuid(),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime(),
  notes: z.string().max(1000).optional(),
});

export const AppointmentUpdateSchema = z.object({
  status: z.enum(["pending", "confirmed", "cancelled"]).optional(),
  notes: z.string().max(1000).optional(),
  cancelledReason: z.string().max(500).optional(),
});
