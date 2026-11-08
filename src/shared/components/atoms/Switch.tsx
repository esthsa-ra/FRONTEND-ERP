import { Switch as AntSwitch } from "antd";
import type { SwitchProps } from "antd";
import { forwardRef } from "react";

export type AppSwitchProps = SwitchProps;

export const Switch = forwardRef<HTMLButtonElement, AppSwitchProps>((props, ref) => {
  return <AntSwitch ref={ref} {...props} />;
});

Switch.displayName = "Switch";

