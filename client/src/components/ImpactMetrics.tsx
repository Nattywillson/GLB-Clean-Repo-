import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";

interface Metric {
  value: string;
  label: string;
}

interface ImpactMetricsProps {
  metrics: Metric[];
  tone?: "light" | "dark";
}

export default function ImpactMetrics({ metrics, tone = "light" }: ImpactMetricsProps) {
  const dark = tone === "dark";

  return (
    <section className={`relative py-16 ${dark ? "surface-deep" : ""}`}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border/60 bg-border/40 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <Reveal
              key={metric.label}
              delay={index * 90}
              className={`group relative px-6 py-10 text-center transition-colors duration-500 ${
                dark ? "bg-[#0b3d4b]" : "bg-card/80 backdrop-blur-sm hover:bg-card"
              }`}
            >
              <div
                className={`font-serif text-4xl font-light leading-none md:text-[3.1rem] ${
                  dark ? "text-white" : "text-primary"
                }`}
              >
                <CountUp value={metric.value} />
              </div>
              <div
                className={`mx-auto mt-3 h-px w-8 transition-all duration-500 group-hover:w-14 ${
                  dark ? "bg-[#f6b8a8]/60" : "bg-[#e8593f]/50"
                }`}
              />
              <p
                className={`mt-3 text-[11px] font-semibold uppercase tracking-[.2em] ${
                  dark ? "text-white/60" : "text-muted-foreground"
                }`}
              >
                {metric.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
