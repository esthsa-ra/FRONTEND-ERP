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
