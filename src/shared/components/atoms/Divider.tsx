import { Divider as AntDivider } from "antd";
import type { DividerProps } from "antd";
import React from "react";

export type AppDividerProps = DividerProps;

export const Divider: React.FC<AppDividerProps> = (props) => {
  return <AntDivider {...props} />;
};

