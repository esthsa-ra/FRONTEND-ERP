//src/shared/components/atoms/Tooltip.tsx
//funcion: Componente Tooltip que permite mostrar un tooltip con las funcionalidades de Ant Design. 
// Se puede pasar cualquier prop de Tooltip de Ant Design.
//un tooltip es un mensaje que aparece cuando el usuario pasa el cursor sobre un
//  elemento.
import { Tooltip as AntTooltip } from "antd";
import type { TooltipProps } from "antd";
import React from "react";

export type AppTooltipProps = TooltipProps;

export const Tooltip: React.FC<AppTooltipProps> = (props) => {
  return <AntTooltip {...props} />;
};

