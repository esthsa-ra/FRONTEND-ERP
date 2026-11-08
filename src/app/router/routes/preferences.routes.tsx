import type { RouteObject } from "react-router-dom";

import { ROUTES } from "@/shared/config/routes.constants";

import { placeholder } from "../placeholder";

// Rutas personales: solo exigen sesión (no hay permiso).
export const preferencesRoutes: RouteObject[] = [
  { path: ROUTES.profile, element: placeholder("Mi Perfil") },
  { path: ROUTES.preferences, element: placeholder("Preferencias personales") },
];
