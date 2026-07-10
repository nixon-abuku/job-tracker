import * as z from "zod";

export const UserSchema = z.object({
  company: z.string(),
  position: z.string(),
  status: z.string(),
  salary: z.number(),
  location: z.string(),
});

export type User = z.infer<typeof UserSchema>;