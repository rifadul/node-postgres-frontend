import { z } from "zod";

export const UserUpdateSchema = z.object({
  name: z.string().min(3, "At least 3 characters").max(100, "At most 100 characters"),
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
});

export const UserPatchSchema = z
  .object({
    name: z.string().min(3).max(100).optional(),
    email: z.string().email().optional(),
  })
  .refine((d) => d.name !== undefined || d.email !== undefined, {
    message: "Provide at least one field",
  });

export type UserUpdateInput = z.infer<typeof UserUpdateSchema>;
export type UserPatchInput = z.infer<typeof UserPatchSchema>;
