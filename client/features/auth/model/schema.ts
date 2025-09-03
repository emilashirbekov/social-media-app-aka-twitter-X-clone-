import {z} from 'zod';

export const LoginSchema = z.object({
    email: z.string().email('Invalid email address').min(1, 'Email is required'),
    password: z.string().min(6, 'Password must be at least 6 characters long'),
})

export const RegisterSchema = z.object({
  email: z.string().email(),
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
  name: z.string().min(1, "Name is required"),
  bio: z.string(),
  avatar: z.string().url("Invalid avatar URL"),
});
