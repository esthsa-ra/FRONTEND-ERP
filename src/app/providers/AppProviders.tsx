import type { PropsWithChildren } from "react";


import { QueryProvider } from "./QueryProvider";
import { ThemeProvider } from "./ThemeProvider";
import { AntdBridge } from "./AntdBridge";
//import { AuthInitializer } from "./AuthInitializer";
import { SessionWatcher } from "./SessionWatcher";
import { AuthGate } from "./AuthGate";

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
