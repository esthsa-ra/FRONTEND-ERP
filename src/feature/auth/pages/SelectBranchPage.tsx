//src/feature/auth/pages/SelectBranchPage.tsx
//funcion : Este componente representa la página de selección de sucursal, que se muestra cuando un usuario autenticado 
// no tiene una sucursal activa pero tiene varias sucursales asignadas. Permite al usuario elegir la sucursal en la que 
// desea trabajar y maneja la transición a la sucursal seleccionada.

import { Building2, Loader2 } from "lucide-react";
import { Navigate } from "react-router-dom";

import { getErrorMessage } from "@/shared/api/error.handler";
import { ROUTES } from "@/shared/config/routes.constants";

import { useBranchOptions } from "../hooks/useBranchOptions";
import { useLogout } from "../hooks/useLogout";
import { useSwitchBranch } from "../hooks/useSwitchBranch";
import { useViewer } from "../hooks/useViewer";

/** Se muestra cuando /me no trae sucursal activa pero el usuario tiene sucursales asignadas. */
export default function SelectBranchPage() {
  const { activeBranch, viewer } = useViewer();
  const { options, isLoading, error, refetch } = useBranchOptions();
  const { switchBranch, isPending, pendingBranchId } = useSwitchBranch();
  const { logout, isPending: loggingOut } = useLogout();

  // Al elegir, /me se refresca, aparece activeBranch y esto redirige solo
  if (activeBranch) return <Navigate to={ROUTES.dashboard.overview} replace />;

  return (
    <section>
      <header className="mb-6 text-center">
        <h1 className="text-xl font-semibold text-content">Elige una sucursal</h1>
        <p className="mt-1 text-sm text-muted">
          {viewer ? `Hola, ${viewer.fullName}. ` : ""}Selecciona dónde vas a trabajar.
        </p>
      </header>

      {isLoading && (
        <div className="space-y-2" aria-busy="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-14 animate-pulse rounded-control bg-line" />
          ))}
        </div>
      )}

      {error && (
        <div role="alert" className="rounded-control border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-600">
          {getErrorMessage(error)}{" "}
          <button className="underline" onClick={() => void refetch()}>
            Reintentar
          </button>
        </div>
      )}

      {!isLoading && !error && options.length === 0 && (
        <p className="text-center text-sm text-muted">No hay sucursales disponibles para tu usuario.</p>
      )}

      <ul className="space-y-2">
        {options.map((branch) => (
          <li key={branch.id}>
            <button
              disabled={isPending}
              onClick={() => switchBranch(branch.id)}
              className="flex w-full items-center gap-3 rounded-control border border-line bg-app px-4 py-3 text-left transition-colors hover:border-accent disabled:opacity-60"
            >
              <Building2 size={20} className="text-accent" />
              <span className="flex-1">
                <span className="block font-medium text-content">{branch.name}</span>
                {branch.code && <span className="text-xs text-muted">{branch.code}</span>}
              </span>
              {pendingBranchId === branch.id && <Loader2 size={16} className="animate-spin text-muted" />}
            </button>
          </li>
        ))}
      </ul>

      <button
        onClick={logout}
        disabled={loggingOut}
        className="mt-6 w-full text-center text-sm text-muted underline hover:text-content"
      >
        Cerrar sesión
      </button>
    </section>
  );
}
