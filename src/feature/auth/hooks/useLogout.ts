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
