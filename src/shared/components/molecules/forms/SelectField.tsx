import React from "react";
import { Select as AntSelect } from "antd";
import type { SelectProps } from "antd";

export interface SelectOption {
  label: React.ReactNode;
  value: string | number;
  disabled?: boolean;
}

export interface SelectFieldProps extends Omit<SelectProps, "options"> {
  options: SelectOption[];
}

export const SelectField: React.FC<SelectFieldProps> = ({
  options,
  placeholder = "Seleccionar...",
  allowClear = true,
  showSearch = true,
  filterOption = (input, option) =>
    String(option?.label ?? "")
      .toLowerCase()
      .includes(input.toLowerCase()),
  className = "",
  ...props
}) => {
  return (
    <AntSelect
      placeholder={placeholder}
      allowClear={allowClear}
      showSearch={showSearch}
      filterOption={filterOption}
      options={options}
      className={`w-full ${className}`}
      {...props}
    />
  );
};

