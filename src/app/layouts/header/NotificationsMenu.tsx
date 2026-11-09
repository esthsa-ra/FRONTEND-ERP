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
          className="relative grid size-9 place-items-center rounded-control text-muted transition-colors hover:bg-line/50 hover:text-content focus-visible:outline-2 focus-visible:outline-accent"
        >
          <Bell size={18} />
          {unread > 0 && (
            <span className="absolute -right-0.5 -top-0.5 grid min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-semibold text-on-accent">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </button>
      )}
      panelClassName="w-80"
    >
      {({ close }) =>
        items.length === 0 ? (
          <p className="px-3 py-6 text-center text-sm text-muted">No tienes alertas pendientes.</p>
        ) : (
          <div className="max-h-96 overflow-y-auto">
            {(Object.keys(groups) as NotificationType[]).map((type) => (
              <section key={type} className="py-1">
                <h3 className="px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted">
                  {NOTIFICATION_LABELS[type]}
                </h3>
                <ul>
                  {groups[type]?.map((n) => {
                    const body = (
                      <>
                        <span className={`block text-sm ${n.read ? "text-muted" : "font-medium text-content"}`}>{n.title}</span>
                        {n.description && <span className="block text-xs text-muted">{n.description}</span>}
                      </>
                    );
                    return (
                      <li key={n.id}>
                        {n.href ? (
                          <Link to={n.href} onClick={close} className="block rounded-control px-3 py-2 hover:bg-line/50">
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
