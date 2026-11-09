// src/shared/components/ui/Slider.tsx
import { memo } from "react";

interface SliderProps {
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  label?: string;
  className?: string;
  disabled?: boolean;
}

export const Slider = memo(function Slider({
  min,
  max,
  step = 1,
  value,
  onChange,
  label,
  className = "",
  disabled = false,
}: SliderProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label className="text-sm font-medium" style={{ color: "var(--color-text-secondary)" }}>
          {label} ({value}m)
        </label>
      )}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-lg appearance-none cursor-pointer"
        style={{
          background: "var(--color-border-light)",
          outline: "none",
          opacity: disabled ? 0.5 : 1,
          accentColor: "var(--color-blue-500)",
        }}
      />
    </div>
  );
});
