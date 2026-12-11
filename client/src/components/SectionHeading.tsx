import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";
import RevealText from "@/components/RevealText";

interface SectionHeadingProps {
  kicker?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  kicker,
  title,
  lede,
  align = "center",
  light = false,
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <Reveal
      className={`${centered ? "text-center" : "text-left"} ${centered ? "mx-auto" : ""} max-w-3xl ${className}`}
    >
      {kicker ? (
        <p className={`kicker ${centered ? "justify-center" : ""} ${light ? "text-[#f6b8a8]" : ""}`}>
          {kicker}
        </p>
      ) : null}
      {typeof title === "string" ? (
        <RevealText
          as="h2"
          text={title}
          className={`mt-5 font-serif font-light leading-[1.06] text-balance text-4xl md:text-5xl lg:text-[3.4rem] ${
            light ? "text-white" : "text-foreground"
          }`}
        />
      ) : (
        <h2
          className={`mt-5 font-serif font-light leading-[1.06] text-balance text-4xl md:text-5xl lg:text-[3.4rem] ${
            light ? "text-white" : "text-foreground"
          }`}
        >
          {title}
        </h2>
      )}
      {lede ? (
        <p
          className={`mt-6 text-lg leading-relaxed text-pretty ${centered ? "mx-auto" : ""} ${
            light ? "text-white/80" : "text-muted-foreground"
          }`}
        >
          {lede}
        </p>
      ) : null}
    </Reveal>
  );
}
