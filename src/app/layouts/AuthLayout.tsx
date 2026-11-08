import { Suspense } from "react";
import { Outlet } from "react-router-dom";

import { PageFallback } from "../router/PageFallback";

/** Contenedor de login y selección de sucursal. */
export function AuthLayout() {
  return (
    <main className="grid min-h-screen place-items-center bg-app p-6">
      <div className="w-full max-w-md rounded-card border border-line bg-surface p-8 shadow-sm">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </div>
    </main>
  );
}
