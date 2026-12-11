import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useTilt } from "@/hooks/useTilt";

interface EventCardProps {
  title: string;
  date: string;
  location: string;
  description: string;
  image?: string;
  /** ISO date used for the badge, when available */
  startsAt?: string;
}

function badge(date: string, startsAt?: string) {
  const value = startsAt ?? date;
  // A bare YYYY-MM-DD is parsed as UTC midnight, which can show the previous
  // day in western timezones. Parse it as a local date instead.
  const parsed = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00` : value);
  if (Number.isNaN(parsed.getTime())) return { month: "TBA", day: "" };
  return {
    month: parsed.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
    day: parsed.toLocaleDateString("en-US", { day: "2-digit" }),
  };
}

export default function EventCard({ title, date, location, description, image, startsAt }: EventCardProps) {
  const { month, day } = badge(date, startsAt);
  const tilt = useTilt();

  return (
    <article
      ref={tilt.ref}
      style={tilt.style}
      {...tilt.handlers}
      className="tilt-card group grid overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_18px_50px_-38px_rgba(11,51,63,.5)] backdrop-blur-xl hover:shadow-[0_30px_60px_-40px_rgba(11,51,63,.55)] md:grid-cols-[minmax(0,18rem)_1fr]"
    >
      <span aria-hidden="true" className="tilt-sheen" style={tilt.glow} />
      <div className="relative h-56 overflow-hidden md:h-full">
        {image ? (
          <img
            src={image}
            alt={title}
            loading="lazy"
            decoding="async"
            className="img-zoom absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#0b3d4b] to-[#17687c]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08252e]/60 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#08252e]/10" />
        <div className="absolute left-5 top-5 flex h-16 w-14 flex-col items-center justify-center rounded-2xl border border-white/40 bg-white/25 text-white backdrop-blur-md">
          <span className="text-[9px] font-bold tracking-[.18em]">{month}</span>
          <span className="font-serif text-xl leading-none">{day}</span>
        </div>
      </div>

      <div className="flex flex-col justify-center p-7 md:p-9">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium uppercase tracking-[.14em] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#c6452c]" />
            {date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#c6452c]" />
            {location}
          </span>
        </div>

        <h3 className="mt-4 font-serif text-2xl font-normal leading-snug text-foreground md:text-[1.7rem]">
          {title}
        </h3>
        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted-foreground">{description}</p>

        <Link href="/contact">
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#c6452c]">
            Reserve a place
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </article>
  );
}
