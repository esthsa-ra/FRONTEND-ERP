//src/feature/auth/schemas/login.schema.ts
//funcion : Este archivo define el esquema de validación para el formulario de inicio de sesión, utilizando la biblioteca Zod.
// El esquema asegura que los datos ingresados por el usuario cumplan con los requisitos mínimos antes de enviarlos al backend.
import { z } from "zod";

export const loginSchema = z.object({
  login: z.string().trim().min(1, "Ingresa tu usuario o correo"),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
