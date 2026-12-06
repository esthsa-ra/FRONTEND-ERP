//src/shared/components/atoms/Skeleton.tsx
//funcion: Componente Skeleton que permite mostrar un esqueleto de carga con las funcionalidades de Ant Design. 
// Se puede pasar cualquier prop de Skeleton de Ant Design.

import { Skeleton as AntSkeleton } from "antd";
import type { SkeletonProps } from "antd";
import React from "react";

export type AppSkeletonProps = SkeletonProps;

export const Skeleton: React.FC<AppSkeletonProps> & {
  Button: typeof AntSkeleton.Button;
  Avatar: typeof AntSkeleton.Avatar;
  Input: typeof AntSkeleton.Input;
  Image: typeof AntSkeleton.Image;
  Node: typeof AntSkeleton.Node;
} = (props) => {
  return <AntSkeleton active {...props} />;
};

Skeleton.Button = AntSkeleton.Button;
Skeleton.Avatar = AntSkeleton.Avatar;
Skeleton.Input = AntSkeleton.Input;
Skeleton.Image = AntSkeleton.Image;
Skeleton.Node = AntSkeleton.Node;

