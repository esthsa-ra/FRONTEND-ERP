// src/shared/components/feedback/EntityTabContent.tsx
//
// Animated container for tab content transitions.
// Wraps children with a slide-in + fade animation when the active key changes.
// No module-specific logic.

import { memo, useRef, useEffect, useState } from "react";
import type { ReactNode } from "react";

export interface EntityTabContentProps {
  /** Current active tab key — triggers animation on change */
  activeKey: string;
  /** Tab content to render */
  children: ReactNode;
}

export const EntityTabContent = memo(function EntityTabContent({
  activeKey,
  children,
}: EntityTabContentProps) {
  const [displayedKey, setDisplayedKey] = useState(activeKey);
  const [animating, setAnimating] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeKey !== displayedKey) {
      setAnimating(true);
      // Brief exit animation
      const timeout = setTimeout(() => {
        setDisplayedKey(activeKey);
        setAnimating(false);
      }, 180);
      return () => clearTimeout(timeout);
    }
  }, [activeKey, displayedKey]);

  return (
    <div
      ref={contentRef}
      className="w-full"
      style={{
        opacity: animating ? 0 : 1,
        transform: animating ? "translateY(8px)" : "translateY(0)",
        transition:
          "opacity 0.2s ease, transform 0.2s ease",
      }}
    >
      {children}
    </div>
  );
});
