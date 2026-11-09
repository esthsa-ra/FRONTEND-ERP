import { NavLink } from "react-router-dom";

import type { NavItem } from "./navigation.config";
import { useSidebarStore } from "./sidebar.store";

export function SidebarItem({ item }: { item: NavItem }) {
  const closeMobile = useSidebarStore((s) => s.closeMobile);

  return (
    <li>
      <NavLink
        to={item.path}
        end={item.end}
        onClick={closeMobile}
        className={({ isActive }) =>
          `block truncate rounded-control px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-accent ${
            isActive ? "bg-accent/10 font-medium text-accent" : "text-muted hover:bg-line/50 hover:text-content"
          }`
        }
      >
        {item.label}
      </NavLink>
    </li>
  );
}
