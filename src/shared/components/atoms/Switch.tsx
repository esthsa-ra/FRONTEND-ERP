//src/shared/components/atoms/Switch.tsx
//funcion: Componente Switch que permite mostrar un switch con las funcionalidades de Ant Design. 
// Se puede pasar cualquier prop de Switch de Ant Design.
// Un switch es un componente que permite al usuario activar o desactivar una opción,
// y se puede personalizar el texto, la orientación y el estilo.
import { Switch as AntSwitch } from "antd";
import type { SwitchProps } from "antd";
import { forwardRef } from "react";

export type AppSwitchProps = SwitchProps;

export const Switch = forwardRef<HTMLButtonElement, AppSwitchProps>((props, ref) => {
  return <AntSwitch ref={ref} {...props} />;
});

Switch.displayName = "Switch";

