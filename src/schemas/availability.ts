import { z } from "zod";

export const AvailabilitySlotSchema = z.object({
  weekday: z.number().min(0).max(6),
  startTime: z.string(),
  endTime: z.string(),
});
