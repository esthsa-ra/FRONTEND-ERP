//src/app/router/guards/AuthGuard.tsx
//funcion: Exige sesión. Sin sesión → /login (recordando a dónde iba). Con sesión pero sin
//  acceso → pantalla de bloqueo.
import { Navigate, Outlet, useLocation } from "react-router-dom";

import { AccessBlockedPage, isBlocked, useViewer } from "@/feature/auth";
import { ROUTES } from "@/shared/config/routes.constants";

/** Exige sesión. Sin sesión → /login (recordando a dónde iba). Con sesión pero sin acceso → pantalla de bloqueo. */
export function AuthGuard() {
  const { isAuthenticated, access } = useViewer();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.login} replace state={{ from: location }} />;
  }
  if (isBlocked(access)) return <AccessBlockedPage status={access} />;

  return <Outlet />;
}
