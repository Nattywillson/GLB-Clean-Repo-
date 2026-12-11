import PageShell from "@/components/PageShell";
import EventCard from "@/components/EventCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { upcomingEvents, pastEvents } from "@/data/events";

export default function Events() {
  return (
    <PageShell
      title="Events & Gatherings"
      description="Summits, workshops and virtual sessions where members learn together, build partnerships and plan the work ahead."
      hero={{
        image: "/assets/hero-image.png",
        video: "/assets/gathering.mp4",
        kicker: "Come together",
        title: "Events & gatherings",
        subtitle:
          "Connect with fellow members, learn from experts, and engage with our global community — online and in person, throughout the year.",
        showCTA: false,
      }}
    >
      <section className="py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Tabs defaultValue="upcoming" className="w-full">
            <div className="flex flex-col items-center gap-8">
              <TabsList className="grid h-auto w-full max-w-md grid-cols-2 rounded-full border border-white/70 bg-white/60 p-1.5 backdrop-blur">
                <TabsTrigger
                  value="upcoming"
                  className="rounded-full px-5 py-2.5 text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow"
                  data-testid="tab-upcoming"
                >
                  Upcoming
                </TabsTrigger>
                <TabsTrigger
                  value="past"
                  className="rounded-full px-5 py-2.5 text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow"
                  data-testid="tab-past"
                >
                  Past events
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="upcoming" className="mt-14 space-y-6">
              {upcomingEvents.map((event, index) => (
                <Reveal key={event.title} delay={index * 60}>
                  <EventCard {...event} />
                </Reveal>
              ))}
            </TabsContent>

            <TabsContent value="past" className="mt-14 space-y-6">
              {pastEvents.map((event, index) => (
                <Reveal key={event.title} delay={index * 60}>
                  <EventCard {...event} />
                </Reveal>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="surface-soft py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="glass-strong flex flex-col items-center gap-6 rounded-[2rem] p-10 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <SectionHeading
                align="left"
                kicker="Host with us"
                title="Bring a gathering to your city"
                className="!mx-0"
              />
              <p className="mt-3 max-w-xl text-sm text-muted-foreground">
                Members host chapter meetings, fundraisers and awareness events in more than twenty cities. We provide
                the format, the speakers and the follow-up.
              </p>
            </div>
            <a
              href="/contact"
              className="inline-flex flex-none items-center justify-center rounded-full bg-[#e8593f] px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Start planning
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
