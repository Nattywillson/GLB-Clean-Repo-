import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { useTilt } from "@/hooks/useTilt";

interface StoryCardProps {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  slug: string;
  readTime?: string;
}

export default function StoryCard({ title, excerpt, category, date, image, slug, readTime }: StoryCardProps) {
  const tilt = useTilt();

  return (
    <Link href={`/stories/${slug}`} className="group block h-full" data-testid={`card-story-${slug}`}>
      <article
        ref={tilt.ref}
        style={tilt.style}
        {...tilt.handlers}
        className="tilt-card flex h-full flex-col overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_18px_50px_-38px_rgba(11,51,63,.5)] backdrop-blur-xl hover:shadow-[0_32px_60px_-40px_rgba(11,51,63,.55)]"
      >
        <span aria-hidden="true" className="tilt-sheen" style={tilt.glow} />
        <div className="relative h-52 overflow-hidden">
          <img
            src={image}
            alt={title}
            loading="lazy"
            decoding="async"
            className="img-zoom h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08252e]/45 to-transparent" />
          <span className="absolute left-4 top-4 rounded-full border border-white/40 bg-white/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-[.16em] text-white backdrop-blur-md">
            {category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <p className="text-[11px] font-medium uppercase tracking-[.18em] text-muted-foreground">
            {date}
            {readTime ? ` · ${readTime}` : ""}
          </p>
          <h3 className="mt-3 font-serif text-[1.4rem] font-normal leading-snug text-foreground transition-colors group-hover:text-primary">
            {title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{excerpt}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#c6452c]">
            Read the story
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </article>
    </Link>
  );
}
