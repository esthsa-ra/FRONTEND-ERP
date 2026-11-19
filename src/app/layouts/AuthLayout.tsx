// src/app/layouts/AuthLayout.tsx
// funcion: Layout contenedor limpio (sin header ni sidebar) para las rutas de autenticación
//          (login y selección de sucursal), que renderiza las vistas hijas mediante Outlet
//          gestionando su carga diferida (lazy loading) con Suspense y PageFallback.

import { Suspense } from "react";
import { Outlet } from "react-router-dom";

import { PageFallback } from "../router/PageFallback";

/** Contenedor de login y selección de sucursal. */
export function AuthLayout() {
  return (
    <main className="">
      <div className="">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </div>
    </main>
  );
}
