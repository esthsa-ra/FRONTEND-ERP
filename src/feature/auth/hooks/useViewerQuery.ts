//src/feature/auth/hooks/useViewerQuery.ts
//funcion : Este hook proporciona una consulta para obtener la información del usuario autenticado desde el backend, 
// incluyendo sus datos, sucursal activa, roles y permisos. Facilita la gestión de la autenticación y autorización 
// en la aplicación frontend.
import { queryOptions, useQuery } from "@tanstack/react-query";

import { authService } from "../services/auth.service";
import { useAuthStore } from "../store/auth.store";

import { authKeys } from "./auth.keys";

export const viewerQueryOptions = queryOptions({
  queryKey: authKeys.me,
  queryFn: ({ signal }) => authService.me(signal),
  staleTime: 5 * 60 * 1000,
  refetchOnWindowFocus: true, // si te quitan un permiso, se refleja al volver a la pestaña
});

export function useViewerQuery() {
  const token = useAuthStore((s) => s.token);
  return useQuery({ ...viewerQueryOptions, enabled: Boolean(token) });
}
