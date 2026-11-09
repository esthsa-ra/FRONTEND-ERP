import { ChevronDown } from "lucide-react";

import type { NavGroup } from "./navigation.config";
import { SidebarItem } from "./SidebarItem";

interface SidebarGroupProps {
  group: NavGroup;
  open: boolean;
  active: boolean;
  onToggle: () => void;
}

// Con el sidebar colapsado (solo escritorio) se ocultan textos y submenús; todo por CSS, sin JS de viewport
const hideWhenCollapsed = "md:group-data-[collapsed=true]/sidebar:hidden";

export function SidebarGroup({ group, open, active, onToggle }: SidebarGroupProps) {
  const Icon = group.icon;

  return (
    <li>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        title={group.label}
        className={`flex w-full items-center gap-3 rounded-control px-3 py-2 text-sm font-medium transition-colors hover:bg-line/50 focus-visible:outline-2 focus-visible:outline-accent ${
          active ? "text-accent" : "text-content"
        }`}
      >
        <Icon size={18} className="shrink-0" />
        <span className={`flex-1 truncate text-left ${hideWhenCollapsed}`}>{group.label}</span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-muted transition-transform motion-reduce:transition-none ${
            open ? "rotate-180" : ""
          } ${hideWhenCollapsed}`}
        />
      </button>

      {open && (
        <ul className={`ml-5 mt-1 space-y-0.5 border-l border-line pl-3 ${hideWhenCollapsed}`}>
          {group.items.map((item) => (
            <SidebarItem key={item.path} item={item} />
          ))}
        </ul>
      )}
    </li>
  );
}
