//src/app/providers/QueryProvider.tsx
//funcion: Proveedor de contexto de React Query para la aplicación. 
// Envuelve a los componentes hijos con QueryClientProvider y les proporciona el queryClient.
import { QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";

import { queryClient } from "@/app/config/query-client.config";

export function QueryProvider({ children }: { children: ReactNode }) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
