import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  value: string;
  duration?: number;
  className?: string;
}

/**
 * Animates the numeric part of a stat like "$250M" or "15,000+"
 * the first time it scrolls into view.
 */
export default function CountUp({ value, duration = 1600, className = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);
  const started = useRef(false);

  useEffect(() => {
    const match = value.match(/^([^0-9]*)([0-9][0-9,.]*)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const [, prefix, digits, suffix] = match;
    const target = Number(digits.replace(/,/g, ""));
    if (!Number.isFinite(target)) {
      setDisplay(value);
      return;
    }

    const decimals = digits.includes(".") ? 1 : 0;
    const grouped = digits.includes(",");

    const format = (n: number) => {
      const rounded = decimals ? n.toFixed(1) : Math.round(n).toString();
      const [whole, fraction] = rounded.split(".");
      const withGroups = grouped ? whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : whole;
      return `${prefix}${withGroups}${fraction ? `.${fraction}` : ""}${suffix}`;
    };

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(format(target));
      return;
    }

    setDisplay(format(0));

    const node = ref.current;
    const run = () => {
      if (started.current) return;
      started.current = true;
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(format(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
        else setDisplay(format(target));
      };

      requestAnimationFrame(tick);
    };

    if (!node || typeof IntersectionObserver === "undefined") {
      run();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
