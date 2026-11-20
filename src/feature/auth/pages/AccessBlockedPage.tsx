//src/feature/auth/pages/AccessBlockedPage.tsx
//funcion : Este componente representa la pantalla de bloqueo de acceso, que se muestra cuando un usuario autenticado 
// no tiene permisos suficientes para operar en la aplicación. Proporciona información sobre el estado de bloqueo y 
// permite al usuario cerrar sesión.

import { ShieldAlert } from "lucide-react";

import { useLogout } from "../hooks/useLogout";
import { ACCESS_MESSAGES, type BlockedStatus } from "../utils/access.utils";

/** Pantalla de bloqueo cuando hay sesión pero el usuario no puede operar (sin sucursales, permisos o inactivo). */
export function AccessBlockedPage({ status }: { status: BlockedStatus }) {
  const { logout, isPending } = useLogout();
  const { title, description } = ACCESS_MESSAGES[status];

  return (
    <main className="grid min-h-screen place-items-center bg-app p-6">
      <div className="w-full max-w-md rounded-card border border-line bg-surface p-8 text-center">
        <ShieldAlert size={40} className="mx-auto mb-4 text-accent" />
        <h1 className="text-xl font-semibold text-content">{title}</h1>
        <p className="mt-2 text-sm text-muted">{description}</p>
        <button
          onClick={logout}
          disabled={isPending}
          className="mt-6 rounded-control bg-accent px-4 py-2 text-on-accent hover:opacity-90 disabled:opacity-60"
        >
          Cerrar sesión
        </button>
      </div>
    </main>
  );
}
