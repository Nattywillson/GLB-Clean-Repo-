import { useMemo, useState } from "react";
import PageShell from "@/components/PageShell";
import StoryCard from "@/components/StoryCard";
import Reveal from "@/components/Reveal";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { stories, storyCategories } from "@/data/stories";

export default function Stories() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return stories.filter((story) => {
      const matchesCategory = category === "All" || story.category === category;
      const matchesTerm =
        !term ||
        story.title.toLowerCase().includes(term) ||
        story.excerpt.toLowerCase().includes(term) ||
        story.category.toLowerCase().includes(term);
      return matchesCategory && matchesTerm;
    });
  }, [searchTerm, category]);

  return (
    <PageShell
      title="Stories & News"
      description="Member spotlights, impact stories and advocacy updates from the Global Women Rising community."
      hero={{
        image: "/assets/hero-image.png",
        video: "/assets/gathering.mp4",
        kicker: "From the field",
        title: "Stories & news",
        subtitle:
          "Updates, member spotlights and impact stories from our global community of women leaders and changemakers.",
        showCTA: false,
      }}
    >
      <section className="py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center gap-6">
            <div className="relative w-full max-w-xl">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search stories…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-12 rounded-full border-white/70 bg-white/70 pl-11 text-sm backdrop-blur placeholder:text-muted-foreground/70"
                data-testid="input-search-stories"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {storyCategories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[.12em] transition-all ${
                    category === item
                      ? "bg-primary text-primary-foreground shadow"
                      : "border border-foreground/10 bg-white/60 text-muted-foreground backdrop-blur hover:border-[#c6452c]/30 hover:text-[#c6452c]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((story, index) => (
              <Reveal key={story.slug} delay={(index % 3) * 90}>
                <StoryCard {...story} />
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="py-24 text-center">
              <p className="font-serif text-2xl font-light text-muted-foreground">No stories match that search.</p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setCategory("All");
                }}
                className="mt-4 text-sm font-semibold text-[#c6452c]"
              >
                Clear filters
              </button>
            </div>
          ) : null}
        </div>
      </section>
    </PageShell>
  );
}
