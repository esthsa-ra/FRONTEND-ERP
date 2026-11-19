//src/app/providers/AuthGate.tsx
//Su función es comprobar si el usuario tiene una sesión válida antes de mostrar el ERP 
// Si el usuario tiene un token, espera a que se cargue la sesión (useViewer) antes de renderizar los hijos.
import { useState, type ReactNode } from "react";

import { endSession, useViewer } from "@/feature/auth";
import { isApiError, getErrorMessage } from "@/shared/api/error.handler";
import { tokenManager } from "@/shared/lib/token-manager";

function BootLoader() {
  return (
    <div role="status" aria-label="Cargando" className="grid min-h-screen place-items-center bg-app">
      <span className="size-8 animate-spin rounded-full border-2 border-line border-t-accent" />
    </div>
  );
}

/**
 * Si la app arranca CON token, espera a /auth/me antes de pintar nada (evita parpadeos de "no autorizado").
 * Solo bloquea en el arranque: tras un login nuevo, useLogin maneja su propio estado de carga.
 */
export function AuthGate({ children }: { children: ReactNode }) {
  const [bootWithToken] = useState(() => Boolean(tokenManager.getToken()));
  const { isLoading, isAuthenticated, error, refetch } = useViewer();

  if (!bootWithToken || isAuthenticated) return <>{children}</>;
  if (isLoading) return <BootLoader />;

  // 401: el interceptor ya está redirigiendo a /login
  if (error && isApiError(error) && error.status === 401) return <BootLoader />;

  if (error) {
    return (
      <main className="grid min-h-screen place-items-center bg-app p-6">
        <div role="alert" className="w-full max-w-md rounded-card border border-line bg-surface p-8 text-center">
          <h1 className="text-lg font-semibold text-content">No pudimos cargar tu sesión</h1>
          <p className="mt-2 text-sm text-muted">{getErrorMessage(error)}</p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={() => void refetch()}
              className="rounded-control bg-accent px-4 py-2 text-on-accent hover:opacity-90"
            >
              Reintentar
            </button>
            <button
              onClick={() => endSession()}
              className="rounded-control border border-line px-4 py-2 text-content hover:border-accent"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}
