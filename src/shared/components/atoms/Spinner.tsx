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

