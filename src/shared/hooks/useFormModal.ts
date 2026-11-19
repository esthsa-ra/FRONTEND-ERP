//src/shared/hooks/useFormModal.ts
//funcion useFormModal: Proporciona un hook personalizado para manejar el estado de un modal 
//de creación/edición. Permite abrir el modal en modo de creación o edición, cerrar el modal y 
//mantener el elemento actual para la edición. Facilita la integración de modales en componentes 
//de interfaz de usuario.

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
