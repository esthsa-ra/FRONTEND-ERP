//src/app/layouts/header/NotificationsMenu.tsx
//funcion: Componente del menú de notificaciones del header. 
// Muestra un icono de campana con un contador de alertas sin leer.
// Al hacer click, despliega un dropdown con las alertas agrupadas por tipo. 
// Cada alerta puede tener un enlace a la pantalla correspondiente.

import { Bell } from "lucide-react";
import { Link } from "react-router-dom";

import { Dropdown } from "@/shared/components/molecules/Dropdown";

import { NOTIFICATION_LABELS, type HeaderNotification, type NotificationType } from "./notification.types";

export function NotificationsMenu({ items }: { items: HeaderNotification[] }) {
  const unread = items.filter((n) => !n.read).length;

  const groups = items.reduce<Partial<Record<NotificationType, HeaderNotification[]>>>((acc, item) => {
    (acc[item.type] ??= []).push(item);
    return acc;
  }, {});

  return (
    <Dropdown
      renderTrigger={(props) => (
        <button
          type="button"
          {...props}
          aria-label={unread > 0 ? `Notificaciones (${unread} sin leer)` : "Notificaciones"}
          className="relative grid size-9 place-items-center rounded-md text-text-secondary transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft"
        >
          <Bell size={18} />
          {unread > 0 && (
            <span className="absolute -right-0.5 -top-0.5 grid min-w-4 place-items-center rounded-full bg-danger px-1 text-[10px] font-semibold text-primary-contrast">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </button>
      )}
      panelClassName="w-80"
    >
      {({ close }) =>
        items.length === 0 ? (
          <p className="px-3 py-6 text-center text-sm text-text-secondary">No tienes alertas pendientes.</p>
        ) : (
          <div className="max-h-96 overflow-y-auto">
            {(Object.keys(groups) as NotificationType[]).map((type) => (
              <section key={type} className="py-1">
                <h3 className="px-3 py-1 text-xs font-semibold uppercase tracking-wide text-text-muted">
                  {NOTIFICATION_LABELS[type]}
                </h3>
                <ul>
                  {groups[type]?.map((n) => {
                    const body = (
                      <>
                        <span className={`block text-sm ${n.read ? "text-text-secondary" : "font-medium text-foreground"}`}>
                          {n.title}
                        </span>
                        {n.description && <span className="block text-xs text-text-secondary">{n.description}</span>}
                      </>
                    );
                    return (
                      <li key={n.id}>
                        {n.href ? (
                          <Link to={n.href} onClick={close} className="block rounded-md px-3 py-2 hover:bg-muted">
                            {body}
                          </Link>
                        ) : (
                          <div className="px-3 py-2">{body}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        )
      }
    </Dropdown>
  );
}