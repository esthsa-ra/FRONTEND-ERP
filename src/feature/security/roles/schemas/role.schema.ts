// src/feature/security/roles/schemas/role.schema.ts
import { z } from "zod";

export const roleSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "El nombre no puede exceder 100 caracteres"),
  guard_name: z.enum(["api", "web"]),
  permissions: z.array(z.number()),
});

export const roleCopySchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "El nombre no puede exceder 100 caracteres"),
});

export type RoleFormSchemaValues = z.infer<typeof roleSchema>;
export type RoleCopySchemaValues = z.infer<typeof roleCopySchema>;
