import { useState } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Lightbox from "@/components/Lightbox";
import StatsMarquee from "@/components/StatsMarquee";
import ImpactMetrics from "@/components/ImpactMetrics";
import ProgramCard from "@/components/ProgramCard";
import MemberSpotlight from "@/components/MemberSpotlight";
import EventCard from "@/components/EventCard";
import StoryCard from "@/components/StoryCard";
import Footer from "@/components/Footer";
import AmbientBackground from "@/components/AmbientBackground";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { Link } from "wouter";
import { ArrowRight, Heart, Users, Megaphone, Sparkles, Quote } from "lucide-react";
import { stories } from "@/data/stories";
import { featuredEvents } from "@/data/events";
import usePageMeta from "@/hooks/usePageMeta";

const metrics = [
  { value: "15,000+", label: "Members worldwide" },
  { value: "$250M", label: "Grants awarded" },
  { value: "85", label: "Countries reached" },
  { value: "2M+", label: "Lives impacted" },
];

const programs = [
  {
    icon: Heart,
    title: "Giving Circles",
    description:
      "Pool resources with women who share your values. Learn together, decide together, and fund work that lasts longer than a single grant cycle.",
    link: "/programs",
    image: "/assets/downloaded/giving-circles.jpg",
  },
  {
    icon: Users,
    title: "Mentorship & Leadership",
    description:
      "One-to-one mentorship, peer cohorts, and board readiness for women stepping into bigger rooms — with people who have been in them.",
    link: "/programs",
    image: "/assets/downloaded/mentorship-action.jpg",
  },
  {
    icon: Megaphone,
    title: "Advocacy",
    description:
      "Coordinated campaigns that change policy, not just headlines. Research, coalitions, and the patience to stay until enforcement.",
    link: "/programs",
    image: "/assets/downloaded/advocacy-workshop.jpg",
  },
];

const members = [
  {
    name: "Natalie Willson",
    title: "Board Chair",
    location: "San Francisco, USA",
    quote:
      "Joining Global Women Rising connected me with leaders who share my conviction that generosity is a strategy, not a gesture. We fund differently because we learn together.",
    image: "/assets/downloaded/natalie-willson.jpg",
  },
  {
    name: "Li Wei Chen",
    title: "Executive Director",
    location: "Singapore",
    quote:
      "I came for the network and stayed for the rigour. Every grant we make is followed by a question about what actually changed.",
    image: "/assets/leader1.png",
  },
  {
    name: "Maria Rodriguez",
    title: "Director of Programs",
    location: "Mexico City, Mexico",
    quote:
      "The giving circles amplified our impact far beyond what any of us could do alone. Together we are building something that outlives us.",
    image: "/assets/leader2.png",
  },
];

const gallery = [
  { src: "/assets/downloaded/women-leadership.jpg", label: "Leadership", span: "lg:col-span-2 lg:row-span-2" },
  { src: "/assets/downloaded/women-mentoring.jpg", label: "Mentorship" },
  { src: "/assets/downloaded/Women-Conference.jpg", label: "Gathering" },
  { src: "/assets/downloaded/women-networking.jpg", label: "Network" },
  { src: "/assets/downloaded/women-supporting.jpg", label: "Solidarity", span: "lg:col-span-2" },
  { src: "/assets/downloaded/advocacy-workshop.jpg", label: "Advocacy" },
];

export default function Home() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  usePageMeta({
    title: "Global Women Rising — Empowering Women to Rise, Lead, and Thrive",
    description:
      "An international community of women leaders, changemakers and philanthropists accelerating gender equality through collective giving, mentorship and advocacy.",
    path: "/",
  });

  return (
    <div className="relative">
      <AmbientBackground />
      <Navigation />

      <Hero
        image="/assets/hero-image.png"
        video="/assets/home.mp4"
        size="full"
        kicker="A global community since 2010"
        title="Empowering women to rise, lead, and thrive"
        subtitle="Global Women Rising is an international community of visionary women leaders, changemakers and philanthropists accelerating gender equality through collective giving, mentorship and advocacy."
      />

      <div className="relative -mt-14 z-10">
        <ImpactMetrics metrics={metrics} />
      </div>

      {/* Who we are */}
      <section className="relative py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <Reveal direction="left" className="relative">
              <div className="relative">
                <div className="overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(11,51,63,.45)]">
                  <img
                    src="/assets/downloaded/women-leadership.jpg"
                    alt="Women leaders in conversation"
                    className="h-[26rem] w-full object-cover md:h-[32rem]"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-8 -right-2 w-44 overflow-hidden rounded-3xl border-4 border-[#faf7f2] shadow-xl md:-right-8 md:w-56">
                  <img
                    src="/assets/downloaded/women-mentoring.jpg"
                    alt="A mentor and mentee"
                    className="h-40 w-full object-cover md:h-48"
                    loading="lazy"
                  />
                </div>
                <div className="glass-strong absolute -left-3 top-8 hidden rounded-2xl px-5 py-4 md:block">
                  <p className="font-serif text-3xl font-light text-primary">15k</p>
                  <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-muted-foreground">
                    Women connected
                  </p>
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal>
                <p className="kicker">Who we are</p>
                <h2 className="mt-5 font-serif text-4xl font-light leading-[1.05] text-balance md:text-5xl">
                  A movement built on <span className="italic text-[#c6452c]">collective</span> power
                </h2>
                <p className="lede mt-6">
                  We direct resources, expertise and influence toward the women and girls building change in their own
                  communities. Not charity — partnership, with the patience to see it through.
                </p>
              </Reveal>

              <div className="mt-10 space-y-5">
                {[
                  {
                    title: "Give together",
                    text: "Giving circles that pool capital and share the work of deciding where it goes.",
                  },
                  {
                    title: "Grow together",
                    text: "Mentorship and leadership programs matched by region, sector and ambition.",
                  },
                  {
                    title: "Speak together",
                    text: "Advocacy campaigns with a single evidence base and one list of asks.",
                  },
                ].map((item, index) => (
                  <Reveal key={item.title} delay={index * 100} className="flex gap-4">
                    <span className="mt-1 grid h-8 w-8 flex-none place-items-center rounded-full bg-[#e8593f]/10 text-[#c6452c]">
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-medium text-foreground">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={200} className="mt-10">
                <Link href="/about">
                  <span className="inline-flex items-center gap-2 border-b border-[#c6452c]/40 pb-1 text-sm font-semibold text-[#c6452c] transition-colors hover:border-[#c6452c]">
                    Read our story
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="surface-soft relative overflow-hidden py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            kicker="What we do"
            title="Three ways the work gets done"
            lede="Each program is designed to compound: the relationships built in a giving circle become the network behind a policy campaign, and the mentor you meet becomes the person who names you in a room you are not in."
          />

          <div className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program, index) => (
              <Reveal key={program.title} delay={index * 110}>
                <ProgramCard {...program} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-12 text-center">
            <Link href="/programs">
              <span className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-white/60 px-7 py-3 text-sm font-medium text-foreground backdrop-blur transition-all hover:-translate-y-0.5 hover:border-[#c6452c]/40 hover:text-[#c6452c]">
                Explore all programs <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Statement band */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/downloaded/leadership-summit.jpg"
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(8,37,46,.92),rgba(11,61,75,.78)_45%,rgba(8,37,46,.9))]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <Reveal>
                <p className="kicker !text-[#f6b8a8]">Why it matters</p>
                <h2 className="mt-5 font-serif text-4xl font-light leading-[1.05] text-white text-balance md:text-[3.4rem]">
                  Transforming lives, one relationship at a time
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
                  Every day, women in this community break barriers, open doors and lift each other up. The change is
                  rarely dramatic — it is a loan approved, a promotion offered, a law enforced.
                </p>
              </Reveal>

              <div className="mt-10 grid grid-cols-3 gap-4">
                {[
                  { value: "15,000+", label: "Women empowered" },
                  { value: "85", label: "Countries" },
                  { value: "$250M", label: "Capital deployed" },
                ].map((stat, index) => (
                  <Reveal
                    key={stat.label}
                    delay={index * 100}
                    className="glass-dark rounded-2xl px-4 py-6 text-center"
                  >
                    <p className="font-serif text-2xl font-light text-white md:text-3xl">{stat.value}</p>
                    <p className="mt-2 text-[10px] font-semibold uppercase tracking-[.16em] text-white/60">
                      {stat.label}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal direction="right" className="glass-dark rounded-[2rem] p-8 md:p-10">
              <Quote className="h-9 w-9 text-[#f6b8a8]/70" />
              <blockquote className="mt-6 font-serif text-2xl font-light leading-snug text-white/95 md:text-[1.9rem]">
                “The grant didn't just fund our program — it validated our approach and brought three more funders to
                the table.”
              </blockquote>
              <div className="mt-8 flex items-center gap-4">
                <img
                  src="/assets/downloaded/natalie-willson.jpg"
                  alt=""
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-white/30"
                  loading="lazy"
                />
                <div>
                  <p className="text-sm font-semibold text-white">Dr. Amara Okafor</p>
                  <p className="text-xs text-white/55">Women's Health Initiative, Nigeria</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="relative py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              kicker="The community"
              title="Women leading change"
              lede="A movement looks like a room full of people who did not have to be there for each other — and chose to be anyway."
              className="!mx-0"
            />
          </div>

          <div className="mt-14 grid auto-rows-[13rem] grid-cols-2 gap-4 lg:grid-cols-4">
            {gallery.map((image, index) => (
              <Reveal
                key={image.src + index}
                delay={index * 70}
                direction="scale"
                className={`relative ${image.span ?? ""}`}
              >
                <button
                  type="button"
                  onClick={() => setLightbox(index)}
                  aria-label={`View ${image.label} larger`}
                  className="group relative block h-full w-full overflow-hidden rounded-2xl text-left"
                >
                  <img
                    src={image.src}
                    alt={image.label}
                    loading="lazy"
                    className="img-zoom h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08252e]/70 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute bottom-4 left-4 text-xs font-semibold uppercase tracking-[.18em] text-white/90">
                    {image.label}
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <MemberSpotlight members={members} />

      {/* Events */}
      <section className="surface-soft py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              align="left"
              kicker="Come together"
              title="Upcoming events"
              className="!mx-0"
            />
            <Link href="/events">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#c6452c]">
                All events <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {featuredEvents.map((event, index) => (
              <Reveal key={event.title} delay={index * 120}>
                <EventCard {...event} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading align="left" kicker="From the field" title="Latest stories" className="!mx-0" />
            <Link href="/stories">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#c6452c]">
                All stories <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {stories.slice(0, 3).map((story, index) => (
              <Reveal key={story.slug} delay={index * 110}>
                <StoryCard {...story} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StatsMarquee />

      {/* Closing CTA */}
      <section className="relative overflow-hidden surface-deep">
        <div className="relative mx-auto max-w-5xl px-6 py-28 text-center md:py-36">
          <Reveal>
            <p className="kicker kicker-center justify-center !text-[#f6b8a8]">Join us</p>
            <h2 className="mt-6 font-serif text-5xl font-light leading-[1.02] text-white text-balance md:text-7xl">
              Ready to rise <span className="italic">together</span>?
            </h2>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/75">
              Join a global sisterhood of women leaders, changemakers and philanthropists. Bring your expertise, your
              curiosity, or simply your conviction that this can be different.
            </p>
            <div className="mt-11 flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/get-involved">
                <span className="btn-glow inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#e8593f] px-10 text-base font-semibold text-white shadow-[0_20px_50px_-18px_rgba(232,89,63,.9)] transition-transform hover:-translate-y-0.5">
                  Join our movement <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
              <Link href="/about">
                <span className="inline-flex h-14 items-center justify-center rounded-full border border-white/30 bg-white/5 px-10 text-base font-medium text-white backdrop-blur transition-colors hover:bg-white/15">
                  Learn our story
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {lightbox !== null ? (
        <Lightbox
          items={gallery}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onChange={setLightbox}
        />
      ) : null}

      <Footer />
    </div>
  );
}
