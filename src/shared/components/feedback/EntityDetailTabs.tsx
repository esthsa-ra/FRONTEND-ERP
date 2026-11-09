// src/shared/components/feedback/EntityDetailTabs.tsx
//
// Reusable tab navigation for entity detail pages.
// Features:
//   · Configurable tab list via props (label, key, icon, hidden)
//   · Active tab indicator with smooth sliding animation
//   · No module-specific logic — works for Person, User, Branch, etc.

import { memo, useRef, useEffect, useState, useCallback } from "react";
import type { ReactNode } from "react";

// ─── Types ─────────────────────────────────────────────────────────────────

export interface EntityTab {
  /** Unique key for the tab */
  key: string;
  /** Display label */
  label: string;
  /** Optional Lucide icon */
  icon?: ReactNode;
  /** If true, tab is hidden (e.g. no permission) */
  hidden?: boolean;
}

export interface EntityDetailTabsProps {
  /** Array of tab configurations */
  tabs: EntityTab[];
  /** Currently active tab key */
  activeKey: string;
  /** Fires when a tab is clicked */
  onChange: (key: string) => void;
}

// ─── Component ─────────────────────────────────────────────────────────────

export const EntityDetailTabs = memo(function EntityDetailTabs({
  tabs,
  activeKey,
  onChange,
}: EntityDetailTabsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [indicatorStyle, setIndicatorStyle] = useState<{
    left: number;
    width: number;
  }>({ left: 0, width: 0 });

  const visibleTabs = tabs.filter((t) => !t.hidden);

  const updateIndicator = useCallback(() => {
    const activeTabEl = tabRefs.current.get(activeKey);
    const container = containerRef.current;
    if (activeTabEl && container) {
      const containerRect = container.getBoundingClientRect();
      const tabRect = activeTabEl.getBoundingClientRect();
      setIndicatorStyle({
        left: tabRect.left - containerRect.left,
        width: tabRect.width,
      });
    }
  }, [activeKey]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator]);

  const setTabRef = useCallback(
    (key: string) => (el: HTMLButtonElement | null) => {
      if (el) tabRefs.current.set(key, el);
      else tabRefs.current.delete(key);
    },
    []
  );

  return (
    <div
      ref={containerRef}
      className="relative flex items-center gap-1 px-5 overflow-x-auto"
      style={{
        background: "transparent",
        borderBottom: "1px solid var(--color-border-light)",
      }}
    >
      {visibleTabs.map((tab) => {
        const isActive = tab.key === activeKey;
        return (
          <button
            key={tab.key}
            ref={setTabRef(tab.key)}
            type="button"
            onClick={() => onChange(tab.key)}
            className="
              relative flex items-center gap-2 px-4 py-3 text-sm font-medium
              transition-colors duration-200 whitespace-nowrap cursor-pointer
              border-none bg-transparent
            "
            style={{
              color: isActive
                ? "var(--color-blue-500)"
                : "var(--color-text-tertiary)",
            }}
            onMouseEnter={(e) => {
              if (!isActive)
                e.currentTarget.style.color = "var(--color-text-secondary)";
            }}
            onMouseLeave={(e) => {
              if (!isActive)
                e.currentTarget.style.color = "var(--color-text-tertiary)";
            }}
          >
            {tab.icon && <span className="flex items-center">{tab.icon}</span>}
            {tab.label}
          </button>
        );
      })}

      {/* Sliding Active Indicator */}
      <div
        className="absolute bottom-0 h-[2.5px] rounded-t-full"
        style={{
          background: "var(--color-blue-500)",
          left: indicatorStyle.left,
          width: indicatorStyle.width,
          transition: "left 0.35s cubic-bezier(0.4, 0, 0.2, 1), width 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      />
    </div>
  );
});
