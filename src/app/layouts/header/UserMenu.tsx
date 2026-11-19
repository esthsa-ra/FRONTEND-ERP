//src/app/layouts/header/UserMenu.tsx
//funcion: Componente del menú de usuario del header. 
// Muestra el avatar y nombre del usuario logueado. 
// Al hacer click, despliega un dropdown con opciones de perfil, preferencias y cerrar sesión.
import { ChevronDown, LogOut, SlidersHorizontal, User } from "lucide-react";

import { useLogout, useViewer } from "@/feature/auth";
import { ROUTES } from "@/shared/config/routes.constants";
import { getInitials } from "@/shared/lib/avatar";
import { Dropdown, DropdownItem } from "@/shared/components/molecules/Dropdown";

function Avatar({ name, url }: { name: string; url: string | null }) {
  return url ? (
    <img src={url} alt="" className="size-8 shrink-0 rounded-full object-cover ring-2 ring-primary-soft" />
  ) : (
    <span
      aria-hidden="true"
      className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-contrast ring-2 ring-primary-soft"
    >
      {getInitials(name)}
    </span>
  );
}

/** Solo opciones personales. La configuración general del ERP vive en el sidebar. */
export function UserMenu() {
  const { viewer, roles } = useViewer();
  const { logout, isPending } = useLogout();

  if (!viewer) return null;

  return (
    <Dropdown
      renderTrigger={(props, { open }) => (
        <button
          type="button"
          {...props}
          aria-label="Menú de usuario"
          className="flex items-center gap-2 rounded-md p-1 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft sm:pr-2"
        >
          <Avatar name={viewer.fullName} url={viewer.avatarUrl} />
          <span className="hidden max-w-32 truncate text-sm font-medium text-foreground md:inline">
            {viewer.fullName}
          </span>
          <ChevronDown
            size={14}
            className={`hidden text-text-muted transition-transform md:block ${open ? "rotate-180" : ""}`}
          />
        </button>
      )}
    >
      {({ close }) => (
        <>
          <div className="flex items-center gap-3 px-3 py-3">
            <Avatar name={viewer.fullName} url={viewer.avatarUrl} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">{viewer.fullName}</p>
              <p className="truncate text-xs text-text-secondary">{viewer.email}</p>
            </div>
          </div>

          {roles.length > 0 && (
            <div className="px-3 pb-3">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-text-muted">
                {roles.length > 1 ? "Roles" : "Rol"}
              </p>
              <ul className="flex flex-wrap gap-1">
                {roles.map((role) => (
                  <li key={role} className="rounded-full bg-primary-soft px-2 py-0.5 text-xs font-medium text-primary">
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="border-t border-border pt-1">
            <DropdownItem to={ROUTES.profile} icon={<User size={16} />} onClick={close}>
              Mi perfil
            </DropdownItem>
            <DropdownItem to={ROUTES.preferences} icon={<SlidersHorizontal size={16} />} onClick={close}>
              Preferencias personales
            </DropdownItem>
          </div>

          <div className="border-t border-border pt-1">
            <DropdownItem icon={<LogOut size={16} />} onClick={logout} disabled={isPending}>
              Cerrar sesión
            </DropdownItem>
          </div>
        </>
      )}
    </Dropdown>
  );
}