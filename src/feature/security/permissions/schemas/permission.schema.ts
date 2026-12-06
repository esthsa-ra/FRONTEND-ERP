// src/feature/security/permissions/schemas/permission.schema.ts
import { z } from "zod";

export const permissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Mínimo 3 caracteres")
    .max(80, "Máximo 80 caracteres")
    .regex(/^[a-z0-9_-]+\.[a-z0-9_-]+$/, "Formato requerido: modulo.accion en minúsculas (ej. productos.ver)"),
  guard_name: z.enum(["api", "web"]),
});

export type PermissionFormValues = z.infer<typeof permissionSchema>;
