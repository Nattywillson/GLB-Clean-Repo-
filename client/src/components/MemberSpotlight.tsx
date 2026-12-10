import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface Member {
  name: string;
  title: string;
  location: string;
  quote: string;
  image: string;
}

interface MemberSpotlightProps {
  members: Member[];
}

export default function MemberSpotlight({ members }: MemberSpotlightProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || members.length < 2) return;
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % members.length), 8000);
    return () => clearInterval(timer);
  }, [paused, members.length]);

  const current = members[index];
  const go = (delta: number) => setIndex((prev) => (prev + delta + members.length) % members.length);

  return (
    <section className="relative overflow-hidden py-24 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[#f7ded6]/50 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="flex flex-col items-center text-center">
          <p className="kicker kicker-center justify-center">Member voices</p>
          <h2 className="mt-5 font-serif text-4xl font-light md:text-5xl">In their own words</h2>
        </div>

        <div
          className="relative mt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="glass-strong relative overflow-hidden rounded-[2rem] px-7 py-12 md:px-16 md:py-16">
            <Quote className="absolute left-8 top-8 h-10 w-10 text-[#e8593f]/20 md:h-14 md:w-14" />

            <div key={current.name} className="animate-fade-in-up">
              <blockquote className="mx-auto max-w-3xl font-serif text-2xl font-light leading-[1.45] text-foreground text-balance md:text-[2rem]">
                “{current.quote}”
              </blockquote>

              <div className="mt-10 flex flex-col items-center gap-4">
                <div className="relative">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#e8593f]/50 to-[#17687c]/40 blur-sm" />
                  <img
                    src={current.image}
                    alt={current.name}
                    loading="lazy"
                    className="relative h-16 w-16 rounded-full object-cover ring-2 ring-white"
                  />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{current.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {current.title} · {current.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-5">
            <button
              onClick={() => go(-1)}
              aria-label="Previous member"
              className="grid h-11 w-11 place-items-center rounded-full border border-border bg-white/70 text-foreground/70 backdrop-blur transition-all hover:-translate-y-0.5 hover:text-primary"
              data-testid="button-spotlight-prev"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex gap-2">
              {members.map((member, i) => (
                <button
                  key={member.name}
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${member.name}`}
                  aria-current={i === index}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === index ? "w-8 bg-[#e8593f]" : "w-2 bg-foreground/20 hover:bg-foreground/40"
                  }`}
                  data-testid={`button-spotlight-dot-${i}`}
                />
              ))}
            </div>

            <button
              onClick={() => go(1)}
              aria-label="Next member"
              className="grid h-11 w-11 place-items-center rounded-full border border-border bg-white/70 text-foreground/70 backdrop-blur transition-all hover:-translate-y-0.5 hover:text-primary"
              data-testid="button-spotlight-next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
