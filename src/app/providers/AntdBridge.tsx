//src/app/providers/AntdBridge.tsx
//funcion: Conecta shared/lib/notify con message/notification de antd.
// Debe estar DENTRO de <App> de antd para heredar el tema.

import { App as AntApp } from "antd";
import { useEffect, type ReactNode } from "react";

import {
  registerNotifyDriver,
  unregisterNotifyDriver,
  type NotifyDriver,
} from "@/shared/lib/notify";

/**
 * Conecta shared/lib/notify con message/notification de antd.
 * Debe estar DENTRO de <App> de antd para heredar el tema.
 */
export function AntdBridge({ children }: { children: ReactNode }) {
  const { message, notification } = AntApp.useApp();

  useEffect(() => {
    const driver: NotifyDriver = {
      show: ({ type, message: title, description, duration, key }) => {
        if (description) {
          notification[type]({ message: title, description, duration, key });
        } else {
          message.open({ type, content: title, duration, key });
        }
      },
    };

    registerNotifyDriver(driver);
    return () => unregisterNotifyDriver(driver);
  }, [message, notification]);

  return <>{children}</>;
}
