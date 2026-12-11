import { Link, useParams } from "wouter";
import PageShell from "@/components/PageShell";
import StoryCard from "@/components/StoryCard";
import Reveal from "@/components/Reveal";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getStory, stories } from "@/data/stories";
import NotFound from "@/pages/not-found";

export default function StoryDetail() {
  const params = useParams<{ slug: string }>();
  const story = getStory(params.slug ?? "");

  if (!story) return <NotFound />;

  const related = stories.filter((item) => item.slug !== story.slug).slice(0, 3);

  return (
    <PageShell
      title={story.title}
      description={story.excerpt}
      image={story.image}
      hero={{
        image: story.image,
        kicker: story.category,
        title: story.title,
        subtitle: `${story.date}${story.author ? ` · ${story.author}` : ""} · ${story.readTime}`,
        showCTA: false,
        size: "compact",
        align: "left",
      }}
    >
      <article className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <Link href="/stories">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-[#c6452c]">
              <ArrowLeft className="h-4 w-4" /> All stories
            </span>
          </Link>

          <div className="mt-10 space-y-7">
            {story.body.map((paragraph, index) => (
              <Reveal key={index} delay={index * 40}>
                <p
                  className={
                    index === 0
                      ? "font-serif text-2xl font-light leading-relaxed text-foreground md:text-[1.7rem]"
                      : "text-[17px] leading-[1.85] text-muted-foreground"
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="hairline my-14" />

          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-muted-foreground">Written by</p>
              <p className="mt-1 font-serif text-xl font-normal">{story.author ?? "Editorial team"}</p>
            </div>
            <Link href="/get-involved">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#e8593f] px-6 py-3 text-sm font-semibold text-white">
                Join the movement <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </article>

      <section className="surface-soft py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-serif text-3xl font-light md:text-4xl">Keep reading</h2>
          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 90}>
                <StoryCard {...item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
