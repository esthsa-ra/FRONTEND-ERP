//src/app/router/placeholder.tsx
//funcion placeholder: Componente de marcador de posición para rutas que aún no tienen 
//una página implementada. Muestra un título y un mensaje indicando que la funcionalidad 
//está pendiente de desarrollo.
import { lazy } from "react";

const PlaceholderPage = lazy(() => import("./pages/PlaceholderPage"));

/**
 * Página provisional de un módulo. Al construir la feature real se reemplaza por:
 *   const RolesPage = lazy(() => import("@/features/security/roles/pages/RolesPage"));
 *   …element: guarded(PERMISSIONS.roles.ver, <RolesPage />)
 * (cada página es un chunk aparte; por eso se importa por su ruta y no por el index.ts del feature)
 */
export const placeholder = (title: string) => <PlaceholderPage title={title} />;
