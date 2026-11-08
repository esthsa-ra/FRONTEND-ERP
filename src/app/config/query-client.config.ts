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
