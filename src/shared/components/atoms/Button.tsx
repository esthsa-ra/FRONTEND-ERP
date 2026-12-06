//src/shared/components/atoms/Button.tsx
//funcion: Componente Button que permite mostrar un botón con variantes semánticas de diseño. 
// Se puede pasar cualquier prop de Button de Ant Design.
// Se puede pasar un tooltip opcional sobre el botón.
import React, { forwardRef } from "react";
import { Button as AntButton, Tooltip } from "antd";
import type { ButtonProps } from "antd";
import type { TooltipPlacement } from "antd/es/tooltip";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "danger"
  | "ghost"
  | "text"
  | "default";

export type AppButtonProps = {
  /** Texto del botón */
  children?: React.ReactNode;
  /** Icono del botón */
  icon?: React.ReactNode;
  /** Tooltip opcional sobre el botón */
  tooltip?: React.ReactNode;
  /** Posición del tooltip */
  tooltipPlacement?: TooltipPlacement;
  /** Variante semántica de diseño */
  variant?: ButtonVariant;
} & Omit<ButtonProps, "children" | "icon" | "variant">;

export const Button = forwardRef<HTMLButtonElement, AppButtonProps>(
  (
    {
      children,
      icon,
      tooltip,
      tooltipPlacement = "top",
      variant,
      type,
      danger,
      className = "",
      ...buttonProps
    },
    ref
  ) => {
    // Resolver type y danger de acuerdo a la variante semántica si fue especificada
    let resolvedType: ButtonProps["type"] = type ?? "default";
    let resolvedDanger: boolean = Boolean(danger);
    let extraClassName = "";

    if (variant === "primary") {
      resolvedType = "primary";
    } else if (variant === "danger") {
      resolvedDanger = true;
      resolvedType = type ?? "default";
    } else if (variant === "secondary" || variant === "outline") {
      resolvedType = "default";
      extraClassName =
        "border-[var(--ui-border-soft)] hover:border-[var(--ui-primary)] hover:text-[var(--ui-primary)]";
    } else if (variant === "ghost" || variant === "text") {
      resolvedType = "text";
    }

    const isIconOnly = !children && Boolean(icon);
    const iconOnlyClass = isIconOnly
      ? "inline-flex items-center justify-center p-0 shrink-0"
      : "";

    const btn = (
      <AntButton
        ref={ref}
        type={resolvedType}
        danger={resolvedDanger}
        icon={icon}
        className={`${iconOnlyClass} ${extraClassName} ${className}`.trim()}
        {...buttonProps}
      >
        {children}
      </AntButton>
    );

    if (tooltip) {
      return (
        <Tooltip
          title={tooltip}
          placement={tooltipPlacement}
          arrow={{ pointAtCenter: true }}
        >
          {btn}
        </Tooltip>
      );
    }

    return btn;
  }
);

Button.displayName = "Button";
