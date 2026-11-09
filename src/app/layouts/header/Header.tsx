import { Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { APP_NAME } from "@/shared/config/app.constants";

import { useSidebarStore } from "../sidebar/sidebar.store";

import { BranchSelector } from "./BranchSelector";
import { HEADER_FEATURES } from "./header.config";
import { NotificationsMenu } from "./NotificationsMenu";
import { UserMenu } from "./UserMenu";

const iconButton =
  "grid size-9 place-items-center rounded-control text-muted transition-colors hover:bg-line/50 hover:text-content focus-visible:outline-2 focus-visible:outline-accent";

/**
 * Logo · sucursal · notificaciones · perfil.
 * (El selector de rol no está: /auth/me solo trae nombres de roles; los roles se muestran en UserMenu.)
 */
export function Header() {
  const collapsed = useSidebarStore((s) => s.collapsed);
  const toggleCollapsed = useSidebarStore((s) => s.toggleCollapsed);
  const openMobile = useSidebarStore((s) => s.openMobile);

  return (
    <header className="relative z-30 flex h-14 shrink-0 items-center gap-2 border-b border-line bg-surface px-3 md:px-4">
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

      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="grid size-8 place-items-center rounded-control bg-accent text-sm font-bold text-on-accent"
        >
          {APP_NAME.charAt(0)}
        </span>
        <span className="font-semibold text-content">{APP_NAME}</span>
      </div>

      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <BranchSelector />
        {HEADER_FEATURES.notifications && <NotificationsMenu items={[]} />}
        <UserMenu />
      </div>
    </header>
  );
}
