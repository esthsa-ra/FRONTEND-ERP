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
