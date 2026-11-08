import { Avatar as AntAvatar } from "antd";
import type { AvatarProps } from "antd";
import React from "react";
import { User } from "lucide-react";

export type AppAvatarProps = AvatarProps;

const InternalAvatar: React.FC<AppAvatarProps> = ({ icon, ...props }) => {
  return (
    <AntAvatar
      icon={icon ?? <User size={16} />}
      {...props}
    />
  );
};

type CompoundedAvatar = typeof InternalAvatar & {
  Group: typeof AntAvatar.Group;
};

export const Avatar = InternalAvatar as CompoundedAvatar;
Avatar.Group = AntAvatar.Group;
