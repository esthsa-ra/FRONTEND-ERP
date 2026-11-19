//src/app/layouts/header/Header.tsx
//funcion: Componente del header (barra superior) de la aplicación. Contiene el logo, 
// el selector de sucursal, 
// el menú de notificaciones y el menú de usuario. Se adapta a móvil y escritorio.
import { Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { APP_NAME } from "@/shared/config/app.constants";
import { useTheme } from "@/shared/hooks/useTheme";

import { useSidebarStore } from "../sidebar/sidebar.store";

import { BranchSelector } from "./BranchSelector";
import { HEADER_FEATURES } from "./header.config";
import { NotificationsMenu } from "./NotificationsMenu";
import { UserMenu } from "./UserMenu";

const iconButton =
  "grid size-9 shrink-0 place-items-center rounded-md text-text-secondary transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft";

export function Header() {
  const { theme } = useTheme();
  const collapsed = useSidebarStore((s) => s.collapsed);
  const toggleCollapsed = useSidebarStore((s) => s.toggleCollapsed);
  const openMobile = useSidebarStore((s) => s.openMobile);

  const logoSrc = theme === "dark" ? "/image/Logos/Logo-dark.png" : "/image/Logos/Logo-white.png";

  return (
    <header className="relative z-30 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-surface px-3 md:px-4">
      {/* Móvil: abre el drawer */}
      <button type="button" onClick={openMobile} aria-label="Abrir menú" className={`${iconButton} md:hidden`}>
        <Menu size={20} />
      </button>
      {/* Escritorio: colapsa el sidebar */}
      <button
        type="button"
        onClick={toggleCollapsed}
        aria-label={collapsed ? "Expandir menú" : "Contraer menú"}
        className={`${iconButton} hidden md:grid`}
      >
        {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
      </button>

      <span aria-hidden="true" className="mx-1 hidden h-6 w-px bg-border md:block" />

      <div className="flex min-w-0 items-center gap-2.5">
        <img src={logoSrc} alt="" className="size-8 shrink-0 rounded-md object-cover" />
        <span className="hidden truncate text-sm font-bold tracking-tight text-foreground sm:block">{APP_NAME}</span>
      </div>

      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <BranchSelector />
        {HEADER_FEATURES.notifications && <NotificationsMenu items={[]} />}
        <UserMenu />
      </div>
    </header>
  );
}