import type { RouteObject } from "react-router-dom";

import AppearancePage from "@/feature/preferences/appearance/pages/AppearancePage";
import { ROUTES } from "@/shared/config/routes.constants";

import { placeholder } from "../placeholder";

// Rutas personales: solo exigen sesión (no hay permiso).
export const preferencesRoutes: RouteObject[] = [
  { path: ROUTES.profile, element: placeholder("Mi Perfil") },
  { path: ROUTES.preferences, element: <AppearancePage /> },
];
