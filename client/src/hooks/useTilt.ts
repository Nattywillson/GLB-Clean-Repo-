import { useRef, useState, type CSSProperties, type MouseEvent } from "react";

/**
 * Subtle pointer-driven 3D tilt plus a light sheen that follows the cursor.
 * Returns props to spread onto the card element, plus a style object for the
 * sheen overlay. Respects prefers-reduced-motion by staying flat.
 */
export function useTilt(max = 6) {
  const ref = useRef<HTMLElement | null>(null);
  const [style, setStyle] = useState<CSSProperties>({});
  const [glow, setGlow] = useState<CSSProperties>({ opacity: 0 });

  const prefersReduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReduced()) return;
    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - py) * max * 2;
    const rotateY = (px - 0.5) * max * 2;

    setStyle({
      transform: `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2,
      )}deg) translateY(-4px)`,
    });
    setGlow({
      opacity: 1,
      background: `radial-gradient(420px circle at ${(px * 100).toFixed(1)}% ${(
        py * 100
      ).toFixed(1)}%, rgba(255,255,255,.5), transparent 55%)`,
    });
  };

  const onMouseLeave = () => {
    setStyle({});
    setGlow({ opacity: 0 });
  };

  return { ref, style, glow, handlers: { onMouseMove, onMouseLeave } };
}
