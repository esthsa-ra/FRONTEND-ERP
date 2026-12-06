import React from "react";
import { Modal as AntModal } from "antd";
import type { ModalProps as AntModalProps } from "antd";
import { X } from "lucide-react";

export interface ModalProps extends AntModalProps {
  description?: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  title,
  description,
  children,
  closeIcon = <X size={18} className="text-[var(--ui-text-tertiary)] hover:text-[var(--ui-text-primary)] transition-colors" />,
  centered = true,
  destroyOnHidden = true,
  ...props
}) => {
  const customTitle = (title || description) ? (
    <div className="flex flex-col gap-0.5 pb-2">
      {title && <span className="text-base font-semibold text-[var(--ui-text-primary)]">{title}</span>}
      {description && <span className="text-xs text-[var(--ui-text-secondary)] font-normal">{description}</span>}
    </div>
  ) : null;

  return (
    <AntModal
      title={customTitle}
      centered={centered}
      closeIcon={closeIcon}
      destroyOnHidden={destroyOnHidden}
      {...props}
    >
      {children}
    </AntModal>
  );
};