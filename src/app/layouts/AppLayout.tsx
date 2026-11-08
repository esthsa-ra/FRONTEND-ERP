import { Suspense } from "react";
import { Outlet } from "react-router-dom";

import { useLogout, useViewer } from "@/feature/auth";

import { PageFallback } from "../router/PageFallback";

/**
 * TEMPORAL (Fase 5): barra mínima para probar guards y lazy.
 * La Fase 6 lo reemplaza por Header + Sidebar reales; el <Suspense><Outlet/></Suspense> se conserva.
 */
export function AppLayout() {
  const { viewer, activeBranch, roles } = useViewer();
  const { logout } = useLogout();

  return (
    <div className="min-h-screen bg-app text-content">
      <header className="flex items-center justify-between border-b border-line bg-surface px-6 py-3 text-sm">
        <span>
          <strong>{viewer?.fullName}</strong> · {activeBranch?.name} · {roles.join(", ")}
        </span>
        <button onClick={logout} className="text-muted underline hover:text-content">
          Cerrar sesión
        </button>
      </header>
      <main className="p-6">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
