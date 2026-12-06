//src/shared/components/atoms/Spinner.tsx
//funcion: Componente Spinner que permite mostrar un spinner de carga con las funcionalidades de Ant Design. 
// Se puede pasar cualquier prop de Spin de Ant Design.
// Se puede pasar un icono de lucide-react como prop para personalizar el spinner.
// Un spinner es un componente que indica al usuario que se está realizando una acción en segundo plano,
// y se puede personalizar el tamaño, el color y el estilo.
import { Spin as AntSpin } from "antd";
import type { SpinProps } from "antd";
import React from "react";
import { Loader2 } from "lucide-react";

export type AppSpinnerProps = SpinProps & {
  useLucide?: boolean;
};

export const Spinner: React.FC<AppSpinnerProps> = ({ useLucide = false, indicator, ...props }) => {
  const customIndicator = useLucide ? (
    <Loader2 className="animate-spin text-primary" size={22} />
  ) : (
    indicator
  );

  return <AntSpin indicator={customIndicator} {...props} />;
};

