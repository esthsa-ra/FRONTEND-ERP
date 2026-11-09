import type { ReactNode } from "react";

import type { AppearanceOption } from "../config/appearance.config";

interface AppearanceOptionGroupProps<T extends string> {
  legend: string;
  description: string;
  name: string;
  value: T;
  options: AppearanceOption<T>[];
  onChange: (value: T) => void;
  renderPreview: (value: T) => ReactNode;
}

/** Grupo de opciones con radios nativos: teclado (flechas) y lectores de pantalla funcionan sin código extra. */
export function AppearanceOptionGroup<T extends string>({
  legend,
  description,
  name,
  value,
  options,
  onChange,
  renderPreview,
}: AppearanceOptionGroupProps<T>) {
  return (
    <fieldset className="rounded-card border border-line bg-surface p-5">
      <legend className="px-1 text-base font-semibold text-content">{legend}</legend>
      <p className="mb-4 text-sm text-muted">{description}</p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {options.map((option) => (
          <label key={option.value} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <span className="flex h-full flex-col items-center gap-2 rounded-card border-2 border-line bg-app p-4 text-center transition-colors hover:border-accent/50 peer-checked:border-accent peer-checked:bg-accent/5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
              <span className="grid h-10 place-items-center">{renderPreview(option.value)}</span>
              <span className="text-sm font-medium text-content">{option.label}</span>
              {option.description && <span className="text-xs text-muted">{option.description}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
