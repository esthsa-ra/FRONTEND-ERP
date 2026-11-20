//src/feature/auth/hooks/useLogin.ts
//funcion : Este hook maneja el proceso de inicio de sesión, incluyendo la autenticación del usuario, la obtención de su información y la evaluación de sus permisos.
// Proporciona un mecanismo para redirigir al usuario a la página adecuada según su estado de acceso y sucursal seleccionada.
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { ROUTES } from "@/shared/config/routes.constants";

import type { LoginFormValues } from "../schemas/login.schema";
import { authService } from "../services/auth.service";
import { useAuthStore } from "../store/auth.store";
import { ACCESS_MESSAGES, evaluateAccess, isBlocked } from "../utils/access.utils";

import { authKeys } from "./auth.keys";
import { viewerQueryOptions } from "./useViewerQuery";

const AVOID_RETURN = new Set<string>([ROUTES.login, ROUTES.selectBranch, ROUTES.forbidden]);

/**
 * login → token → /auth/me → evaluar acceso → dashboard | seleccionar sucursal | bloqueo.
 * Esto resuelve la condición de borde del backend: "sin sucursal elegida" ya no se confunde con "sin rol".
 */
export function useLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const setToken = useAuthStore((s) => s.setToken);
  const clearToken = useAuthStore((s) => s.clearToken);
  const [blockMessage, setBlockMessage] = useState<string | null>(null);

  const returnTo = (location.state as { from?: { pathname: string; search?: string } } | null)?.from;

  const mutation = useMutation({
    mutationFn: async (values: LoginFormValues) => {
      const token = await authService.login(values);
      setToken(token);
      try {
        const viewer = await queryClient.fetchQuery({ ...viewerQueryOptions, staleTime: 0 });
        return { viewer, access: evaluateAccess(viewer) };
      } catch (error) {
        clearToken();
        queryClient.removeQueries({ queryKey: authKeys.all });
        throw error;
      }
    },
    onMutate: () => setBlockMessage(null),
    onSuccess: ({ access }) => {
      if (isBlocked(access)) {
        // Revoca el token en el servidor (mejor esfuerzo) y limpia lo local
        void authService.logout().catch(() => undefined);
        clearToken();
        queryClient.removeQueries({ queryKey: authKeys.all });
        setBlockMessage(ACCESS_MESSAGES[access].description);
        return;
      }
      if (access === "needs-branch") {
        navigate(ROUTES.selectBranch, { replace: true });
        return;
      }
      const target =
        returnTo && !AVOID_RETURN.has(returnTo.pathname)
          ? `${returnTo.pathname}${returnTo.search ?? ""}`
          : ROUTES.dashboard.overview;
      navigate(target, { replace: true });
    },
  });

  return {
    login: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
    blockMessage,
  };
}
