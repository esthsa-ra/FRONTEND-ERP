//src/feature/auth/hooks/auth.keys.ts
//funcion : Este archivo define las claves de consulta utilizadas en la gestión de autenticación y permisos, 
// facilitando la organización y el acceso a los datos relacionados con el usuario y sus permisos.
export const authKeys = {
  all: ["auth"] as const,
  me: ["auth", "me"] as const,
  branchOptions: ["auth", "branch-options"] as const,
};
