import { z } from "zod";

export const UpdateProfileSchema = z.object({
  email: z.string().email(),
  username: z.string().min(3, "Username must be at least 3 characters"),
  name: z.string().min(1, "Name is required"),
  bio: z.string(),
  avatar: z.string().url("Invalid avatar URL"),
});

export type UpdateProfileForm = z.infer<typeof UpdateProfileSchema>;
