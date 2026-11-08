import { z } from "zod";

export const loginSchema = z.object({
  login: z.string().trim().min(1, "Ingresa tu usuario o correo"),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
