import { useState } from "react";
import { Navigate } from "react-router-dom";

import { getErrorMessage } from "@/shared/api/error.handler";
import { ROUTES } from "@/shared/config/routes.constants";
import { tokenManager } from "@/shared/lib/token-manager";

import { LoginFooter } from "../components/LoginFooter";
import { LoginForm } from "../components/LoginForm";
import { LoginHeader } from "../components/LoginHeader";
import { useLogin } from "../hooks/useLogin";
import { useViewer } from "../hooks/useViewer";

const LOGOUT_MESSAGES = {
  expired: "Tu sesión expiró por inactividad. Vuelve a iniciar sesión.",
  unauthorized: "Tu sesión ha caducado. Vuelve a iniciar sesión.",
} as const;

export default function LoginPage() {
  const { isAuthenticated } = useViewer();
  // Solo cuenta si ya estaba autenticado al ENTRAR; tras un login nuevo navega useLogin (evita carreras)
  const [alreadyAuthenticated] = useState(isAuthenticated);
  const [logoutReason] = useState(() => tokenManager.consumeLogoutReason());
  const { login, isPending, error, blockMessage } = useLogin();

  if (alreadyAuthenticated) return <Navigate to={ROUTES.dashboard.overview} replace />;

  const errorMessage = blockMessage ?? (error ? getErrorMessage(error, "No se pudo iniciar sesión.") : null);

  return (
    <>
      <LoginHeader />
      {logoutReason && !errorMessage && (
        <p role="status" className="mb-4 rounded-control border border-line bg-app px-3 py-2 text-sm text-muted">
          {LOGOUT_MESSAGES[logoutReason]}
        </p>
      )}
      <LoginForm onSubmit={login} isPending={isPending} errorMessage={errorMessage} />
      <LoginFooter />
    </>
  );
}
