import React from "react";
import { DatePicker } from "antd";
import type { RangePickerProps } from "antd/es/date-picker";
import { Calendar } from "lucide-react";

const { RangePicker } = DatePicker;

export type DateRangePickerProps = RangePickerProps;

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  className = "",
  suffixIcon = <Calendar size={14} className="text-[var(--ui-text-tertiary)]" />,
  ...props
}) => {
  return (
    <RangePicker
      className={`w-full ${className}`}
      suffixIcon={suffixIcon}
      {...props}
    />
  );
};

