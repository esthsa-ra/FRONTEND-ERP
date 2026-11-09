import React from "react";
import { Modal } from "@/shared/components/molecules/overlays/Modal";
import { Button } from "@/shared/components/atoms/Button";

export interface FormModalProps {
  open: boolean;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  onClose: () => void;
  onSubmit?: () => void;
  isLoading?: boolean;
  isDisabled?: boolean;
  submitLabel?: string;
  cancelLabel?: string;
  width?: number;
  maskClosable?: boolean;
}

export const FormModal: React.FC<FormModalProps> = ({
  open,
  title,
  subtitle,
  children,
  onClose,
  onSubmit,
  isLoading = false,
  isDisabled = false,
  submitLabel = "Guardar",
  cancelLabel = "Cancelar",
  width = 560,
  maskClosable = true,
}) => {
  return (
    <Modal
      open={open}
      title={title}
      description={subtitle}
      onCancel={onClose}
      maskClosable={!isLoading && maskClosable}
      width={width}
      footer={
        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--ui-border-soft)]">
          <Button onClick={onClose} disabled={isLoading}>
            {cancelLabel}
          </Button>
          {onSubmit && (
            <Button
              type="primary"
              loading={isLoading}
              disabled={isDisabled}
              onClick={onSubmit}
            >
              {submitLabel}
            </Button>
          )}
        </div>
      }
    >
      <div className="py-2 space-y-4">
        {children}
      </div>
    </Modal>
  );
};

