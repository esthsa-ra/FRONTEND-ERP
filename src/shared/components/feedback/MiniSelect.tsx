// src/shared/components/ui/MiniSelect.tsx
import { memo, useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import type { FilterFieldOption } from "@/shared/types/filter-field.types";

export interface MiniSelectProps {
  value: string;
  options: FilterFieldOption[];
  onChange: (value: string) => void;
  icon?: ReactNode;
  iconColor?: string;
  textColor?: string;
}

export const MiniSelect = memo(function MiniSelect({
  value,
  options,
  onChange,
  icon,
  iconColor = "var(--color-text-secondary)",
  textColor = "var(--color-text-primary)",
}: MiniSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const selected = options.find((o) => o.value === value);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-4 px-6 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2"
        style={
          {
            border: "1px solid var(--color-border-light)",
            background: "var(--color-bg-main-1)",
            "--tw-ring-color": "var(--color-text-link)",
          } as React.CSSProperties
        }
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        {icon && (
          <span className="flex items-center" style={{ color: iconColor }}>
            {icon}
          </span>
        )}
        <span style={{ color: textColor }}>{selected?.label ?? value}</span>
        <ChevronDown size={14} style={{ color: "var(--color-cyan-500)" }} />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 top-full mt-1 z-50 min-w-[170px] p-1.5 rounded-xl"
          style={{
            background: "var(--color-bg-main-2)",
            border: "1px solid var(--color-border-light)",
            boxShadow:
              "0 8px 24px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={option.value === value}
              onClick={() => {
                onChange(String(option.value));
                setOpen(false);
              }}
              className="flex items-center w-full px-3 py-2 rounded-lg text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2"
              style={{
                color:
                  option.value === value
                    ? "var(--color-text-primary)"
                    : "var(--color-text-secondary)",
                fontWeight: option.value === value ? 600 : 400,
                background:
                  option.value === value
                    ? "var(--color-text-quaternary)"
                    : "transparent",
              }}
              onMouseEnter={(e) => {
                if (option.value !== value)
                  e.currentTarget.style.background =
                    "var(--color-text-quaternary)";
              }}
              onMouseLeave={(e) => {
                if (option.value !== value)
                  e.currentTarget.style.background = "transparent";
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
});
