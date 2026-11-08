import type { PropsWithChildren } from "react";

import { Toaster } from "sonner";

//import { QueryProvider } from "./QueryProvider";
import { ThemeProvider } from "./ThemeProvider";

import { useUIStore } from "@/shared/store/ui.store";

//import { AuthInitializer } from "./AuthInitializer";
//import { SessionWatcher } from "./SessionWatcher";

export const AppProviders = ({ children }: PropsWithChildren) => {
  const theme = useUIStore((s) => s.theme);

  return (
    //<QueryProvider>
      <ThemeProvider>
        <Toaster
          theme={theme}
          position="top-right"
          richColors
          toastOptions={{
            classNames: {
              toast: "toast--base",
              success: "toast--success",
              error: "toast--error",
              warning: "toast--warning",
              info: "toast--info",
            },
          }}
        />
        {/*<AuthInitializer>
          <SessionWatcher>*/}
            {children}
        {/*  </SessionWatcher>
        </AuthInitializer>*/}
      </ThemeProvider>
    //</QueryProvider>
  );
};
