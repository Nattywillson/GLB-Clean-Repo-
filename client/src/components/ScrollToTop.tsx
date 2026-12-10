import { useEffect } from "react";
import { useLocation } from "wouter";

/** Reset scroll on route change (but keep in-page anchors working). */
export default function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [location]);

  return null;
}
