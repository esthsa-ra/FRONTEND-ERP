// src/app/config/query-client.config.ts
// funcion: Configura el cliente global de React Query definiendo los tiempos de caché (3 min frescos,
//          7 min en memoria), desactivando recargas al cambiar de pestaña y estableciendo hasta 2
//          reintentos solo en fallos de servidor, timeouts (408) o límite de peticiones (429),
//          sin reintentar envíos de datos (mutations).

import { QueryClient } from "@tanstack/react-query";

import { isApiError } from "@/shared/api/error.handler";

const MAX_RETRIES = 2;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000 * 3,//3 MINUTOS
      gcTime:7 * 60 * 1000,//7 MINUTOS
      refetchOnWindowFocus: false,
      //El retry es para ver las veces que se inttenta 500 y 408 y 429
      retry: (failureCount, error) => {
        // Errores del cliente (400-499) no mejoran reintentando, salvo timeouts y límite de tasa
        if (isApiError(error) && error.status && error.status < 500) {
          return [408, 429].includes(error.status) && failureCount < MAX_RETRIES;
        }
        return failureCount < MAX_RETRIES;
      },
    },
    mutations: { retry: false },
  },
});
