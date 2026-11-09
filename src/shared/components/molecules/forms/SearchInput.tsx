import React, { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/shared/components/atoms/Input";
import type { InputProps } from "antd";

export interface SearchInputProps extends Omit<InputProps, "onChange"> {
  value?: string;
  onSearchChange?: (value: string) => void;
  debounceMs?: number;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  value = "",
  onSearchChange,
  debounceMs = 300,
  placeholder = "Buscar...",
  className = "",
  ...props
}) => {
  const [internalValue, setInternalValue] = useState(value);

  useEffect(() => {
    setInternalValue(value);
  }, [value]);

  useEffect(() => {
    if (!onSearchChange) return;
    const timer = setTimeout(() => {
      onSearchChange(internalValue);
    }, debounceMs);
    return () => clearTimeout(timer);
  }, [internalValue, debounceMs, onSearchChange]);

  return (
    <Input
      prefix={<Search size={15} className="text-[var(--ui-text-tertiary)]" />}
      placeholder={placeholder}
      allowClear
      value={internalValue}
      onChange={(e) => setInternalValue(e.target.value)}
      className={className}
      {...props}
    />
  );
};

