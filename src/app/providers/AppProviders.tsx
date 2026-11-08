import type { PropsWithChildren } from "react";


import { QueryProvider } from "./QueryProvider";
import { ThemeProvider } from "./ThemeProvider";
import { AntdBridge } from "./AntdBridge";
//import { AuthInitializer } from "./AuthInitializer";
//import { SessionWatcher } from "./SessionWatcher";

export const AppProviders = ({ children }: PropsWithChildren) => {
  

  return (
    <QueryProvider>
      <ThemeProvider>
        <AntdBridge>
        {/*<AuthInitializer>
          <SessionWatcher>*/}
            {children}
        {/*  </SessionWatcher>
        </AuthInitializer>*/}
        </AntdBridge>
      </ThemeProvider>
    </QueryProvider>
  );
};
