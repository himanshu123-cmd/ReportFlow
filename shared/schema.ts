import { z } from "zod";

export const RoleEnum = z.enum(["Owner", "Manager", "Viewer"]);
export const PlanEnum = z.enum(["Free", "Pro", "Enterprise"]);
export const StatusEnum = z.enum(["Active", "Inactive", "Cancelled"]);

export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  role: RoleEnum,
  agencyId: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export const insertUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  role: RoleEnum,
  agencyId: z.string(),
});
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const agencySchema = z.object({
  id: z.string(),
  name: z.string(),
  plan: PlanEnum,
  status: StatusEnum,
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export const insertAgencySchema = z.object({
  name: z.string(),
});

export const clientSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email().optional(),
  agencyId: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export const insertClientSchema = z.object({
  name: z.string(),
  email: z.string().email().optional(),
});

export const subscriptionSchema = z.object({
  id: z.string(),
  agencyId: z.string(),
  plan: PlanEnum,
  status: StatusEnum,
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export type User = z.infer<typeof userSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Agency = z.infer<typeof agencySchema>;
export type InsertAgency = z.infer<typeof insertAgencySchema>;
export type Client = z.infer<typeof clientSchema>;
export type InsertClient = z.infer<typeof insertClientSchema>;
export type Subscription = z.infer<typeof subscriptionSchema>;
