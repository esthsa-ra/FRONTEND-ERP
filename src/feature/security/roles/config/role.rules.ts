import type { Role } from "../types/role.types";

/** Roles de sistema: no se editan ni eliminan desde la UI (el backend debe reforzarlo igual). */
const PROTECTED_ROLES = ["Super Admin"];

export const isProtectedRole = (role: Pick<Role, "name">): boolean => PROTECTED_ROLES.includes(role.name);
