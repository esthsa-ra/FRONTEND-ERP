import { useCallback, useState } from "react";

type Mode = "create" | "edit";

interface ModalState<T> {
  open: boolean;
  mode: Mode;
  item: T | null;
}

/** Estado de un modal de crear/editar. `item` se conserva al cerrar para que la animación no parpadee. */
export function useFormModal<T = unknown>() {
  const [state, setState] = useState<ModalState<T>>({ open: false, mode: "create", item: null });

  const openCreate = useCallback(() => setState({ open: true, mode: "create", item: null }), []);
  const openEdit = useCallback((item: T) => setState({ open: true, mode: "edit", item }), []);
  const close = useCallback(() => setState((prev) => ({ ...prev, open: false })), []);

  return {
    open: state.open,
    mode: state.mode,
    item: state.item,
    isEdit: state.mode === "edit",
    openCreate,
    openEdit,
    close,
  };
}
