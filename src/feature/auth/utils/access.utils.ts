//src/feature/auth/utils/access.utils.ts
//funcion : Este archivo contiene utilidades para evaluar el acceso del usuario autenticado al sistema, 
// incluyendo la verificación de su estado, sucursales asignadas y permisos. Proporciona funciones para determinar 
// si un usuario puede acceder al sistema y para generar mensajes de error apropiados en caso de bloqueo de acceso.

import type { Viewer } from "../types/auth.types";

export type AccessStatus = "ok" | "needs-branch" | "inactive" | "no-branches" | "no-permissions";
export type BlockedStatus = Exclude<AccessStatus, "ok" | "needs-branch">;

/** ¿Puede este usuario entrar al sistema? Se evalúa tras el login y en cada carga con sesión. */
export function evaluateAccess(viewer: Viewer): AccessStatus {
  if (!viewer.active) return "inactive";
  if (viewer.branchIds.length === 0) return "no-branches";
  if (viewer.permissions.length === 0) return "no-permissions";
  if (!viewer.activeBranch) return "needs-branch";
  return "ok";
}

export const isBlocked = (status: AccessStatus | null): status is BlockedStatus =>
  status === "inactive" || status === "no-branches" || status === "no-permissions";

export const ACCESS_MESSAGES: Record<BlockedStatus, { title: string; description: string }> = {
  inactive: {
    title: "Usuario inactivo",
    description: "Tu usuario está desactivado. Contacta al administrador.",
  },
  "no-branches": {
    title: "Sin sucursales asignadas",
    description: "No tienes sucursales activas asignadas. Pide a un administrador que te asigne una.",
  },
  "no-permissions": {
    title: "Sin permisos",
    description: "Tu usuario no tiene permisos asignados. Pide a un administrador que revise tu rol.",
  },
};
