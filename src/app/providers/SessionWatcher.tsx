//src/app/providers/SessionWatcher.tsx
//funcion: Vigila la inactividad. La actividad se registra con cada petición API (ver http.setup).
// Como el reloj vive en localStorage, si otra pestaña continúa la sesión, esta se entera sola.

import { useCallback, useEffect, useState, type ReactNode } from "react";

import { endSession, useLogout, useViewer } from "@/feature/auth";
import {
  SESSION_CHECK_INTERVAL_MS,
  SESSION_WARNING_BEFORE_MS,
} from "@/shared/config/session.constants";
import { tokenManager } from "@/shared/lib/token-manager";

import { SessionExpirationModal } from "./SessionExpirationModal";

/**
 * Vigila la inactividad. La actividad se registra con cada petición API (ver http.setup).
 * Como el reloj vive en localStorage, si otra pestaña continúa la sesión, esta se entera sola.
 */
export function SessionWatcher({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useViewer();
  const { logout } = useLogout();
  const [warning, setWarning] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) return;

    const check = () => {
      const remaining = tokenManager.getRemainingMs();
      if (remaining <= 0) {
        endSession("expired");
        return;
      }
      setWarning(remaining <= SESSION_WARNING_BEFORE_MS);
    };

    const interval = window.setInterval(check, SESSION_CHECK_INTERVAL_MS);
    // Los timers se frenan en pestañas en segundo plano: al volver, se revisa de inmediato
    const onVisible = () => document.visibilityState === "visible" && check();
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [isAuthenticated]);

  const handleContinue = useCallback(() => {
    tokenManager.updateLastActivity(true);
    setWarning(false);
  }, []);

  const handleExpire = useCallback(() => endSession("expired"), []);

  return (
    <>
      {children}
      {isAuthenticated && warning && (
        <SessionExpirationModal onContinue={handleContinue} onLogout={logout} onExpire={handleExpire} />
      )}
    </>
  );
}
