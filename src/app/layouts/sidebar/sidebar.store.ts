import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SidebarState {
  /** Escritorio: solo iconos */
  collapsed: boolean;
  /** Móvil: drawer abierto (no se persiste) */
  mobileOpen: boolean;
  toggleCollapsed: () => void;
  expand: () => void;
  openMobile: () => void;
  closeMobile: () => void;
}

export const useSidebarStore = create<SidebarState>()(
  persist(
    (set) => ({
      collapsed: false,
      mobileOpen: false,
      toggleCollapsed: () => set((s) => ({ collapsed: !s.collapsed })),
      expand: () => set({ collapsed: false }),
      openMobile: () => set({ mobileOpen: true }),
      closeMobile: () => set({ mobileOpen: false }),
    }),
    { name: "erp-sidebar", partialize: (s) => ({ collapsed: s.collapsed }) },
  ),
);
