import React, { forwardRef } from "react";
import { Button as AntButton, Tooltip } from "antd";
import type { ButtonProps } from "antd";

export type AppButtonProps = {
  /** Texto del botón */
  children?: React.ReactNode;
  /** Icono del botón */
  icon?: React.ReactNode;
  /** Tooltip opcional sobre el botón */
  tooltip?: string;
} & Omit<ButtonProps, "children" | "icon">;

export const Button = forwardRef<HTMLButtonElement, AppButtonProps>(
  ({ children, icon, tooltip, shape, ...buttonProps }, ref) => {
    // Si no tiene texto y solo tiene icono, podemos sugerir circle si no se definió shape
    const resolvedShape = !children && icon && !shape ? "circle" : shape;

    const btn = (
      <AntButton
        ref={ref}
        icon={icon}
        shape={resolvedShape}
        {...buttonProps}
      >
        {children}
      </AntButton>
    );

    if (tooltip) {
      return <Tooltip title={tooltip}>{btn}</Tooltip>;
    }

    return btn;
  }
);

Button.displayName = "Button";
