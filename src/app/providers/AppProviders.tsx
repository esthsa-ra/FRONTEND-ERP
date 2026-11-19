//src/app/providers/AppProviders.tsx
//funcion: Proveedor de contexto de la aplicación. 
// Contiene QueryProvider, ThemeProvider, AntdBridge, AuthGate y SessionWatcher.

import type { PropsWithChildren } from "react";


import { QueryProvider } from "./QueryProvider";
import { ThemeProvider } from "./ThemeProvider";
import { AntdBridge } from "./AntdBridge";
//import { AuthInitializer } from "./AuthInitializer";
import { SessionWatcher } from "./SessionWatcher";
import { AuthGate } from "./AuthGate";

/**
 * Query → Theme → AuthGate → SessionWatcher → app
 * Theme va antes que Auth: el loader, el bloqueo y el modal de sesión ya tienen tema.
 */

export const AppProviders = ({ children }: PropsWithChildren) => {
  

  return (
    <QueryProvider>
      <ThemeProvider>
        <AntdBridge>
          <AuthGate>
          {/*<AuthInitializer>*/}
            <SessionWatcher>
              {children}
            </SessionWatcher>
          {/*  </AuthInitializer>*/}
          </AuthGate>
        </AntdBridge>
      </ThemeProvider>
    </QueryProvider>
  );
};
