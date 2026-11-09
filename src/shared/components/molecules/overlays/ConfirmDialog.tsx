import React from "react";
import { Modal } from "./Modal";
import { Button } from "@/shared/components/atoms/Button";
import { Trash2, AlertTriangle, CheckCircle2, Info } from "lucide-react";

export type ConfirmVariant = "danger" | "warning" | "info" | "success" | "primary";

export interface ConfirmDialogProps {
  open: boolean;
  variant?: ConfirmVariant;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  children?: React.ReactNode;
}

const variantConfig: Record<
  ConfirmVariant,
  { icon: React.ReactNode; colorClass: string; confirmDanger?: boolean; confirmType?: "primary" | "default" }
> = {
  danger: {
    icon: <Trash2 size={20} className="text-[var(--ui-danger)]" />,
    colorClass: "bg-[var(--palette-red-20)]",
    confirmDanger: true,
    confirmType: "primary",
  },
  warning: {
    icon: <AlertTriangle size={20} className="text-[var(--ui-warning)]" />,
    colorClass: "bg-[rgba(244,164,17,0.15)]",
    confirmDanger: false,
    confirmType: "primary",
  },
  success: {
    icon: <CheckCircle2 size={20} className="text-[var(--ui-success)]" />,
    colorClass: "bg-[rgba(1,194,242,0.15)]",
    confirmDanger: false,
    confirmType: "primary",
  },
  info: {
    icon: <Info size={20} className="text-[var(--ui-primary)]" />,
    colorClass: "bg-[var(--ui-primary-soft)]",
    confirmDanger: false,
    confirmType: "primary",
  },
  primary: {
    icon: <Info size={20} className="text-[var(--ui-primary)]" />,
    colorClass: "bg-[var(--ui-primary-soft)]",
    confirmDanger: false,
    confirmType: "primary",
  },
};

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  variant = "danger",
  title,
  description,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  isLoading = false,
  onConfirm,
  onCancel,
  children,
}) => {
  const config = variantConfig[variant];

  return (
    <Modal
      open={open}
      onCancel={onCancel}
      footer={
        <div className="flex items-center justify-end gap-2 pt-2">
          <Button onClick={onCancel} disabled={isLoading}>
            {cancelLabel}
          </Button>
          <Button
            type={config.confirmType}
            danger={config.confirmDanger}
            loading={isLoading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      }
      width={440}
    >
      <div className="flex gap-4 pt-1">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${config.colorClass}`}>
          {config.icon}
        </div>
        <div className="flex flex-col gap-1 min-w-0 flex-1">
          <h3 className="text-base font-semibold text-[var(--ui-text-primary)] m-0">
            {title}
          </h3>
          {description && (
            <p className="text-sm text-[var(--ui-text-secondary)] m-0">
              {description}
            </p>
          )}
          {children && <div className="mt-2 text-sm">{children}</div>}
        </div>
      </div>
    </Modal>
  );
};

