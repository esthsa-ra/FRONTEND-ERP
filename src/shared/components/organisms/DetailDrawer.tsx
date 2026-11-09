import React from "react";
import { Drawer as AntDrawer } from "antd";
import { X } from "lucide-react";
import { Button } from "@/shared/components/atoms/Button";

export interface DetailDrawerProps {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  actions?: React.ReactNode;
  width?: number | string;
  className?: string;
}

export const DetailDrawer: React.FC<DetailDrawerProps> = ({
  open,
  onClose,
  title,
  subtitle,
  children,
  actions,
  width = 520,
  className = "",
}) => {
  return (
    <AntDrawer
      open={open}
      onClose={onClose}
      width={width}
      closable={false}
      destroyOnClose
      className={className}
      styles={{
        header: {
          padding: "16px 24px",
          borderBottom: "1px solid var(--ui-border-soft)",
          background: "var(--ui-bg-surface)",
        },
        body: {
          padding: "24px",
          background: "var(--ui-bg-surface)",
        },
        footer: {
          padding: "16px 24px",
          borderTop: "1px solid var(--ui-border-soft)",
          background: "var(--ui-bg-surface)",
        },
      }}
      title={
        <div className="flex items-center justify-between gap-3 w-full">
          <div className="flex flex-col min-w-0">
            <span className="text-base font-bold text-[var(--ui-text-primary)] truncate">
              {title}
            </span>
            {subtitle && (
              <span className="text-xs text-[var(--ui-text-secondary)] font-normal truncate">
                {subtitle}
              </span>
            )}
          </div>
          <Button
            icon={<X size={16} />}
            onClick={onClose}
            tooltip="Cerrar detalle"
            type="text"
            className="shrink-0"
          />
        </div>
      }
      footer={actions ? <div className="flex justify-end gap-2">{actions}</div> : null}
    >
      {children}
    </AntDrawer>
  );
};

