import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, Play } from "lucide-react";

interface HeroProps {
  image: string;
  title: string;
  subtitle: string;
  kicker?: string;
  showCTA?: boolean;
  video?: string;
  /** full = homepage, tall = inner pages, compact = utility pages */
  size?: "full" | "tall" | "compact";
  align?: "center" | "left";
  children?: ReactNode;
}

const sizeClass = {
  full: "min-h-[100svh] py-40",
  tall: "min-h-[68svh] py-36",
  compact: "min-h-[48svh] py-32",
};

export default function Hero({
  image,
  title,
  subtitle,
  kicker,
  showCTA = true,
  video,
  size = "tall",
  align = "center",
  children,
}: HeroProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const centered = align === "center";

  return (
    <section
      className={`relative ${sizeClass[size]} flex items-center overflow-hidden isolate`}
      data-hero
    >
      {/* Media */}
      <div className="absolute inset-0 -z-10">
        {video ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={image}
            className="h-full w-full object-cover scale-[1.02]"
          >
            <source src={video} type="video/mp4" />
          </video>
        ) : (
          <img src={image} alt="" className="h-full w-full object-cover scale-[1.02]" />
        )}

        {/* Readability + brand wash */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,32,40,.62)_0%,rgba(6,32,40,.22)_38%,rgba(6,32,40,.45)_72%,rgba(10,51,64,.92)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_20%_10%,rgba(232,89,63,.28),transparent_55%)] mix-blend-soft-light" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#faf7f2]" />
      </div>

      {/* Floating light */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="animate-float-slow absolute right-[12%] top-28 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
        <div className="animate-float-medium absolute bottom-40 left-[8%] h-28 w-28 rounded-full bg-[#f7ded6]/25 blur-2xl" />
        <div className="animate-float-fast absolute right-[30%] top-1/2 h-16 w-16 rounded-full bg-white/10 blur-xl" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6">
        <div className={centered ? "mx-auto max-w-4xl text-center" : "max-w-3xl"}>
          <div
            className={`transition-all duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)] ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {kicker ? (
              <p
                className={`kicker ${centered ? "justify-center" : ""} mb-6 !text-[#f6c3b3]`}
              >
                {kicker}
              </p>
            ) : null}

            <h1 className="font-serif font-light leading-[.98] text-white text-balance text-5xl sm:text-6xl md:text-7xl lg:text-[5.2rem] drop-shadow-[0_10px_40px_rgba(0,0,0,.35)]">
              {title}
            </h1>

            <p
              className={`mt-7 text-lg md:text-xl leading-relaxed text-white/85 text-pretty ${
                centered ? "mx-auto max-w-2xl" : "max-w-xl"
              }`}
            >
              {subtitle}
            </p>

            {showCTA ? (
              <div className={`mt-10 flex flex-col gap-4 sm:flex-row ${centered ? "justify-center" : ""}`}>
                <Link href="/get-involved">
                  <Button
                    size="lg"
                    className="btn-glow h-14 rounded-full bg-[#e8593f] px-9 text-base font-semibold text-white shadow-[0_20px_50px_-18px_rgba(232,89,63,.9)] hover:bg-[#d94e35]"
                    data-testid="button-cta-get-involved"
                  >
                    Join Our Movement
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/impact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-14 rounded-full border-white/40 bg-white/10 px-9 text-base font-medium text-white backdrop-blur-md hover:bg-white/20 hover:text-white"
                  >
                    <Play className="mr-2 h-4 w-4" />
                    Discover Our Impact
                  </Button>
                </Link>
              </div>
            ) : null}

            {children}
          </div>
        </div>
      </div>

      {size === "full" ? (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70">
          <div className="flex h-11 w-7 items-start justify-center rounded-full border border-white/40 p-1.5">
            <span className="animate-scroll-cue h-2 w-1 rounded-full bg-white/80" />
          </div>
        </div>
      ) : null}
    </section>
  );
}
