//src/shared/components/atoms/Checkbox.tsx
//funcion: Componente Checkbox que permite mostrar un checkbox con las funcionalidades de Ant Design. 
// Se puede pasar cualquier prop de Checkbox de Ant Design.

import { Checkbox as AntCheckbox } from "antd";
import type { CheckboxProps } from "antd";
import { forwardRef } from "react";

export type AppCheckboxProps = CheckboxProps;

export const Checkbox = forwardRef<HTMLInputElement, AppCheckboxProps>((props, ref) => {
  return <AntCheckbox ref={ref as any} {...props} />;
});

Checkbox.displayName = "Checkbox";

