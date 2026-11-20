//src/feature/auth/hooks/useLogout.ts
//funcion : Este hook maneja el proceso de cierre de sesión, incluyendo la invalidación de la sesión en el servidor y la limpieza de la sesión local.
// Proporciona un mecanismo para cerrar la sesión del usuario y redirigirlo a la página de inicio de sesión o a otra página pública.
import { useMutation } from "@tanstack/react-query";

import { authService } from "../services/auth.service";
import { endSession } from "../utils/end-session";

/** Router-agnóstico (también lo usan AuthGate y SessionWatcher, que están fuera del router). */
export function useLogout() {
  const mutation = useMutation({
    // Si el servidor falla, la sesión local se cierra igual
    mutationFn: () => authService.logout().catch(() => undefined),
    onSettled: () => endSession(),
  });

  return { logout: () => mutation.mutate(), isPending: mutation.isPending };
}
