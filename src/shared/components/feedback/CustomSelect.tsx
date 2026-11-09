// src/shared/components/ui/CustomSelect.tsx
import { Select } from "antd";
import type { SelectProps } from "antd";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import "@/shared/components/layout/BranchSelector.css";

export interface CustomSelectProps extends SelectProps {
  icon?: ReactNode;
  fullWidth?: boolean;
}

export const CustomSelect = ({
  icon,
  fullWidth,
  className,
  ...props
}: CustomSelectProps) => {
  return (
    <div
      className={`
        flex items-center px-3 py-0.5 rounded-lg bg-bg-main-1 border border-border-light 
        transition-colors hover:border-cyan-500/50 focus-within:ring-2 focus-within:ring-blue-500/20
        ${fullWidth ? "w-full" : ""}
        ${className || ""}
      `}
      style={{ minHeight: "38px" }}
    >
      {icon && <div className="mr-2 flex-shrink-0 flex items-center">{icon}</div>}
      <Select
        className="w-full flex-1"
        variant="borderless"
        suffixIcon={<ChevronDown size={14} className="text-text-link" />}
        placeholder={props.placeholder || "Selecciona"}
        classNames={{
          popup: {
            root: "app-branch-selector-dropdown bg-bg-main-1 border border-border-light",
          },
        }}
        {...props}
      />
    </div>
  );
};
