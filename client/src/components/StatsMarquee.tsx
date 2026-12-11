const stats = [
  "85 countries",
  "15,000 members",
  "$250M granted",
  "2M+ lives touched",
  "250+ organizations",
  "6 continents",
];

function Row() {
  return (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {stats.map((stat) => (
        <span key={stat} className="flex items-center">
          <span className="whitespace-nowrap font-serif text-lg font-light tracking-wide text-primary/75 md:text-xl">
            {stat}
          </span>
          <span className="mx-6 text-[#e8593f]/60 md:mx-9">✦</span>
        </span>
      ))}
    </div>
  );
}

/** A thin, endlessly scrolling band of impact numbers. Decorative. */
export default function StatsMarquee() {
  return (
    <section className="relative overflow-hidden border-y border-border/60 bg-[#faf7f2] py-4" aria-label="Impact at a glance">
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track flex w-max items-center">
          <Row />
          <Row />
        </div>
      </div>
    </section>
  );
}
