//src/app/router/routes/preferences.routes.tsx
//funcion preferencesRoutes: Define las rutas del módulo de Preferencias en la aplicación. 
//Cada ruta está protegida por permisos y muestra un marcador de posición indicando que 
//la funcionalidad aún no está disponible.
import type { RouteObject } from "react-router-dom";

import AppearancePage from "@/feature/preferences/appearance/pages/AppearancePage";
import { ROUTES } from "@/shared/config/routes.constants";

import { placeholder } from "../placeholder";

// Rutas personales: solo exigen sesión (no hay permiso).
export const preferencesRoutes: RouteObject[] = [
  { path: ROUTES.profile, element: placeholder("Mi Perfil") },
  { path: ROUTES.preferences, element: <AppearancePage /> },
];
