import { z } from "zod";

export const ProfileSchema = z.object({
  fullName: z.string().min(1, "Required"),
  phone: z.string().optional(),
  timezone: z.string().default("America/Los_Angeles"),
  role: z.enum(["user", "provider", "admin"]),
});
