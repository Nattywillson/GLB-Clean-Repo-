import { useLocation } from "wouter";
import type { ReactNode } from "react";

/**
 * Re-keys its children on every route change so each page fades/slides in.
 * Cheap and dependency-free; respects reduced motion via CSS.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return (
    <div key={location} className="page-transition">
      {children}
    </div>
  );
}
