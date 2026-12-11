import { useEffect, useRef, useState } from "react";

export interface GivingGoal {
  label: string;
  /** 0–100 */
  value: number;
  detail?: string;
}

function useCountUp(target: number, start: boolean, duration = 1300) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let frame = 0;
    const begin = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - begin) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, start, duration]);

  return value;
}

function Bar({ goal, active, index }: { goal: GivingGoal; active: boolean; index: number }) {
  const value = useCountUp(goal.value, active);

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-sm font-medium text-foreground">{goal.label}</p>
        <p className="font-serif text-xl font-light text-primary">{value}%</p>
      </div>
      {goal.detail ? <p className="mt-1 text-xs text-muted-foreground">{goal.detail}</p> : null}
      <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-primary/10">
        <div
          className="h-full rounded-full bg-[linear-gradient(90deg,#17687c,#e8593f)]"
          style={{
            width: active ? `${goal.value}%` : "0%",
            transition: "width 1.4s cubic-bezier(.22,1,.36,1)",
            transitionDelay: `${index * 120}ms`,
          }}
        />
      </div>
    </div>
  );
}

export default function GivingProgress({ goals }: { goals: GivingGoal[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setActive(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="space-y-8">
      {goals.map((goal, index) => (
        <Bar key={goal.label} goal={goal} active={active} index={index} />
      ))}
    </div>
  );
}
