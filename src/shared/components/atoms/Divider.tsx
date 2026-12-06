//src/shared/components/atoms/Divider.tsx
//funcion: Componente Divider que permite mostrar un separador de contenido con las funcionalidades 
// de Ant Design. 
// Se puede pasar cualquier prop de Divider de Ant Design.
// El divider puede ser horizontal o vertical, y se puede personalizar el texto, 
// la orientación y el estilo.
import { Divider as AntDivider } from "antd";
import type { DividerProps } from "antd";
import React from "react";

export type AppDividerProps = DividerProps;

export const Divider: React.FC<AppDividerProps> = (props) => {
  return <AntDivider {...props} />;
};

