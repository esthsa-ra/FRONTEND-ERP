import React, { useEffect, useState, useRef } from "react";
import { Search, X } from "lucide-react";

/** Propiedades del campo compartido de búsqueda con emisión diferida. */
export interface SearchInputProps {
  /** Texto de búsqueda actual. */
  value?: string;
  /** Recibe el texto después del debounce configurado. */
  onSearchChange?: (value: string) => void;
  /** Texto de ayuda dentro del campo. */
  placeholder?: string;
  /** Tiempo de espera antes de notificar cambios, en milisegundos. */
  debounceMs?: number;
  /** Clases adicionales para el campo. */
  className?: string;
  /** Enfoca el campo al montarse. */
  autoFocus?: boolean;
  /** Impide editar o limpiar el campo. */
  disabled?: boolean;
}

/** Captura texto de búsqueda y notifica cambios con debounce. */
export const SearchInput: React.FC<SearchInputProps> = ({
  value = "",
  onSearchChange,
  placeholder = "Buscar...",
  debounceMs = 300,
  className = "",
  autoFocus = false,
  disabled = false,
}) => {
  const [internalValue, setInternalValue] = useState(value);
  const internalValueRef = useRef(value);
  const isFirstRender = useRef(true);
  const skipNextDebounce = useRef(false);

  // Sincroniza el campo cuando cambia el valor controlado desde el consumidor.
  useEffect(() => {
    if (value !== internalValueRef.current) {
      skipNextDebounce.current = true;
      internalValueRef.current = value;
      setInternalValue(value);
    }
  }, [value]);

  // Evita emitir de nuevo los cambios originados externamente o por la limpieza inmediata.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (skipNextDebounce.current) {
      skipNextDebounce.current = false;
      return;
    }

    if (!onSearchChange) return;

    const timer = setTimeout(() => {
      onSearchChange(internalValue);
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [internalValue, debounceMs, onSearchChange]);

  const handleClear = () => {
    skipNextDebounce.current = true;
    internalValueRef.current = "";
    setInternalValue("");
    onSearchChange?.("");
  };

  return (
    <div
      className={`
        relative flex items-center w-full min-w-[200px] max-w-sm
        h-9 px-3 rounded-[var(--ui-radius-md)]
        bg-[var(--ui-bg-muted)] hover:bg-[var(--ui-bg-surface)]
        border border-[var(--ui-border-soft)] hover:border-[var(--ui-border-medium)]
        focus-within:border-[var(--ui-primary)] focus-within:ring-2 focus-within:ring-[var(--ui-primary-soft)] focus-within:bg-[var(--ui-bg-surface)]
        transition-all duration-150 group
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        ${className}
      `.trim()}
    >
      {/* Icono de búsqueda */}
      <Search
        size={15}
        className="text-[var(--ui-text-tertiary)] group-focus-within:text-[var(--ui-primary)] shrink-0 transition-colors"
      />

      {/* Campo de texto nativo */}
      <input
        type="text"
        value={internalValue}
        onChange={(e) => {
          internalValueRef.current = e.target.value;
          setInternalValue(e.target.value);
        }}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        aria-label={placeholder}
        className="
          flex-1 ml-2.5 bg-transparent border-none outline-none
          text-xs sm:text-sm text-[var(--ui-text-primary)] placeholder:text-[var(--ui-text-tertiary)]
          font-normal min-w-0
        "
      />

      {/* Limpia la búsqueda actual cuando hay texto */}
      {internalValue && !disabled && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Limpiar búsqueda"
          title="Limpiar"
          className="
            flex items-center justify-center w-4 h-4 rounded-full
            text-[var(--ui-text-tertiary)] hover:text-[var(--ui-text-primary)] hover:bg-[var(--ui-border-soft)]
            transition-colors shrink-0 ml-1 cursor-pointer
          "
        >
          <X size={12} />
        </button>
      )}
    </div>
  );
};
