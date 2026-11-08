import React, { useEffect, useRef, useState } from "react";
import { Button as AntButton, Tooltip } from "antd";
import type { ButtonProps } from "antd";

export type AppButtonProps = {
  /** Texto del botón. Si no se pasa, es solo icono. */
  children?: React.ReactNode;
  /** Icono del botón. */
  icon?: React.ReactNode;
  /** Tooltip. Se muestra SOLO cuando el botón queda sin texto o explícitamente requerido. */
  tooltip?: string;
  /** Ancho mínimo (px) para mostrar texto. Default 80. */
  minWidthForText?: number;
} & Omit<ButtonProps, "children" | "icon">;

export function Button({
  children,
  icon,
  tooltip,
  minWidthForText = 80,
  ...buttonProps
}: AppButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [showText, setShowText] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new ResizeObserver(([entry]) => {
      setShowText(entry.contentRect.width >= minWidthForText);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [minWidthForText]);

  const shouldShowText = Boolean(children) && showText;
  const shouldShowTooltip = (!shouldShowText && Boolean(tooltip)) || (!children && Boolean(tooltip));

  const btn = (
    <AntButton
      ref={ref}
      icon={icon}
      shape={!shouldShowText && icon && !buttonProps.shape ? "circle" : buttonProps.shape}
      {...buttonProps}
    >
      {shouldShowText ? children : null}
    </AntButton>
  );

  if (shouldShowTooltip) {
    return <Tooltip title={tooltip}>{btn}</Tooltip>;
  }

  return btn;
}
