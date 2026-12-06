//src/shared/components/atoms/Badge.tsx
//funcion: Componente Badge que permite mostrar un contador o un indicador de estado. 
// Se puede pasar cualquier prop de Badge de Ant Design.
//Contador sobre un ícono (notificaciones o carrito):
//Un puntito de color junto a una pestaña para avisar que hay algo nuevo sin mostrar
import { Badge as AntBadge } from "antd";
import type { BadgeProps } from "antd";
import React from "react";

export type AppBadgeProps = BadgeProps;

const InternalBadge: React.FC<AppBadgeProps> = (props) => {
  return <AntBadge {...props} />;
};

type CompoundedBadge = typeof InternalBadge & {
  Ribbon: typeof AntBadge.Ribbon;
};

export const Badge = InternalBadge as CompoundedBadge;
Badge.Ribbon = AntBadge.Ribbon;
