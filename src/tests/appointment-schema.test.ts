import { describe, it, expect } from "vitest";
import { AppointmentCreateSchema } from "@/schemas/appointment";

describe("AppointmentCreateSchema", () => {
  it("rejects invalid dates", () => {
    const res = AppointmentCreateSchema.safeParse({
      userId: crypto.randomUUID(),
      providerId: crypto.randomUUID(),
      appointmentTypeId: crypto.randomUUID(),
      startsAt: "not-a-date",
      endsAt: "not-a-date",
    });
    expect(res.success).toBe(false);
  });
});
