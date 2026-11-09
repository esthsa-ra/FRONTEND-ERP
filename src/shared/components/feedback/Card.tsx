// src/shared/components/ui/Card.tsx
//
// Reusable card component using project CSS variables.
// No hardcoded colors — uses theme-aware variables.

import { memo } from "react";
import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}
//ELIMINARRRR SARA
export const Card = memo(function Card({
  children,
  className = "",
  style,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-lg overflow-hidden ${className}`}
      style={{
        background: "var(--color-bg-main-2)",
        border: "1px solid var(--color-border-light)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
});
