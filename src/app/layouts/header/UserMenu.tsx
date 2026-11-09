import { ChevronDown, LogOut, SlidersHorizontal, User } from "lucide-react";

import { useLogout, useViewer } from "@/feature/auth";
import { ROUTES } from "@/shared/config/routes.constants";
import { getInitials } from "@/shared/lib/avatar";
import { Dropdown, DropdownItem } from "@/shared/components/molecules/Dropdown";

function Avatar({ name, url }: { name: string; url: string | null }) {
  return url ? (
    <img src={url} alt="" className="size-8 shrink-0 rounded-full object-cover" />
  ) : (
    <span
      aria-hidden="true"
      className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-xs font-semibold text-on-accent"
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
          className="flex items-center gap-2 rounded-control p-1 transition-colors hover:bg-line/50 focus-visible:outline-2 focus-visible:outline-accent sm:pr-2"
        >
          <Avatar name={viewer.fullName} url={viewer.avatarUrl} />
          <span className="hidden max-w-32 truncate text-sm text-content md:inline">{viewer.fullName}</span>
          <ChevronDown size={14} className={`hidden text-muted transition-transform md:block ${open ? "rotate-180" : ""}`} />
        </button>
      )}
    >
      {({ close }) => (
        <>
          <div className="flex items-center gap-3 px-3 py-3">
            <Avatar name={viewer.fullName} url={viewer.avatarUrl} />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-content">{viewer.fullName}</p>
              <p className="truncate text-xs text-muted">{viewer.email}</p>
            </div>
          </div>

          {roles.length > 0 && (
            <div className="px-3 pb-3">
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted">
                {roles.length > 1 ? "Roles" : "Rol"}
              </p>
              <ul className="flex flex-wrap gap-1">
                {roles.map((role) => (
                  <li key={role} className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="border-t border-line pt-1">
            <DropdownItem to={ROUTES.profile} icon={<User size={16} />} onClick={close}>
              Mi perfil
            </DropdownItem>
            <DropdownItem to={ROUTES.preferences} icon={<SlidersHorizontal size={16} />} onClick={close}>
              Preferencias personales
            </DropdownItem>
          </div>

          <div className="border-t border-line pt-1">
            <DropdownItem icon={<LogOut size={16} />} onClick={logout} disabled={isPending}>
              Cerrar sesión
            </DropdownItem>
          </div>
        </>
      )}
    </Dropdown>
  );
}
