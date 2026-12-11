import { Link } from "wouter";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { useTilt } from "@/hooks/useTilt";

interface ProgramCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  link: string;
  image?: string;
  index?: number;
}

export default function ProgramCard({ icon: Icon, title, description, link, image }: ProgramCardProps) {
  const tilt = useTilt();

  return (
    <article
      ref={tilt.ref}
      style={tilt.style}
      {...tilt.handlers}
      className="tilt-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_20px_50px_-35px_rgba(11,51,63,.55)] backdrop-blur-xl hover:shadow-[0_36px_70px_-40px_rgba(11,51,63,.6)]"
    >
      <span aria-hidden="true" className="tilt-sheen" style={tilt.glow} />
      {image ? (
        <div className="relative h-52 overflow-hidden">
          <img
            src={image}
            alt={title}
            loading="lazy"
            decoding="async"
            className="img-zoom h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08252e]/55 via-transparent to-transparent" />
          <span className="absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-white/25 text-white backdrop-blur-md">
            <Icon className="h-5 w-5" />
          </span>
        </div>
      ) : null}

      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-serif text-2xl font-normal leading-snug text-foreground">{title}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">{description}</p>
        <Link href={link}>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#c6452c] transition-colors hover:text-[#a93822]">
            Learn more
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </Link>
      </div>
    </article>
  );
}
