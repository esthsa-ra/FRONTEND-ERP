//src/feature/auth/pages/LoginPage.tsx
//funcion : Este componente representa la página de inicio de sesión, que permite a los usuarios autenticarse en la aplicación.
// Maneja la presentación del formulario de inicio de sesión, la visualización de mensajes de error y el redireccionamiento 
// después de un inicio de sesión exitoso.

import { useState } from "react";
import { Navigate } from "react-router-dom";
import { Info } from "lucide-react";

import { getErrorMessage } from "@/shared/api/error.handler";
import { ROUTES } from "@/shared/config/routes.constants";
import { tokenManager } from "@/shared/lib/token-manager";

import { LoginFooter } from "../components/LoginFooter";
import { LoginForm } from "../components/LoginForm";
import { LoginHeader } from "../components/LoginHeader";
import { useLogin } from "../hooks/useLogin";
import { useViewer } from "../hooks/useViewer";

const BG_IMAGE = "/image/fondo.webp"; // cambia por tu imagen de fondo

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

  const errorMessage =
    blockMessage ?? (error ? getErrorMessage(error, "No se pudo iniciar sesión.") : null);

  return (
    <div
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-cover bg-center p-4"
      style={{ backgroundImage: `url('${BG_IMAGE}')` }}
    >
      {/* Velo + blur sobre la imagen */}
      <div
        aria-hidden
        className="absolute inset-0 backdrop-blur-[6px]"
        style={{ backgroundColor: "color-mix(in srgb, var(--ui-bg-main) 10%, transparent)" }}
      />

      {/* Resplandores del color de acento */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full blur-3xl"
        style={{ backgroundColor: "var(--ui-primary-soft)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full blur-3xl"
        style={{ backgroundColor: "var(--ui-primary-soft)" }}
      />

      {/* Tarjeta */}
      <main
        className="relative w-full max-w-md rounded-xl border border-border px-8 py-9 shadow-2xl backdrop-blur-xl sm:px-10"
        style={{ backgroundColor: "color-mix(in srgb, var(--ui-bg-surface) 82%, transparent)" }}
      >
        <LoginHeader />

        {logoutReason && !errorMessage && (
          <div
            role="status"
            className="mb-4 flex items-start gap-2 rounded-md border px-3.5 py-2.5 text-sm"
            style={{
              borderColor: "color-mix(in srgb, var(--ui-warning) 40%, transparent)",
              backgroundColor: "color-mix(in srgb, var(--ui-warning) 12%, transparent)",
              color: "var(--ui-text-primary)",
            }}
          >
            <Info size={16} className="mt-0.5 shrink-0" style={{ color: "var(--ui-warning)" }} />
            <span>{LOGOUT_MESSAGES[logoutReason]}</span>
          </div>
        )}

        <LoginForm onSubmit={login} isPending={isPending} errorMessage={errorMessage} />
        <LoginFooter />
      </main>
    </div>
  );
}