import { Tooltip as AntTooltip } from "antd";
import type { TooltipProps } from "antd";
import React from "react";

export type AppTooltipProps = TooltipProps;

export const Tooltip: React.FC<AppTooltipProps> = (props) => {
  return <AntTooltip {...props} />;
};

