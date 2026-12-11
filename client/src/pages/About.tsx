import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { Download, Check } from "lucide-react";

const leaders = [
  {
    name: "Dr. Natalie Willson",
    title: "Board Chair",
    image: "/assets/downloaded/natalie-willson.jpg",
    bio: "25+ years in social impact investing; former CEO of a global technology fund.",
  },
  {
    name: "Li Wei Chen",
    title: "Executive Director",
    image: "/assets/leader1.png",
    bio: "Global development expert and long-standing advocate for women's economic rights.",
  },
  {
    name: "Maria Rodriguez",
    title: "Director of Programs",
    image: "/assets/leader2.png",
    bio: "Philanthropic strategist focused on participatory grantmaking and impact measurement.",
  },
  {
    name: "Fatima Al-Rashid",
    title: "Director of Advocacy",
    image: "/assets/leader3.png",
    bio: "International human rights lawyer and policy advisor on gender equality legislation.",
  },
  {
    name: "Josefina Clark",
    title: "Head of People",
    image: "/assets/josefina.png",
    bio: "Talent and culture leader who has built diverse teams across four continents.",
  },
];

const values = [
  { title: "Collective action", text: "Individual generosity is a start; coordinated generosity is a strategy." },
  { title: "Local leadership", text: "The women closest to a problem are the closest to its solution." },
  { title: "Patient capital", text: "Multi-year commitments, not one-off grants that end when the photo does." },
  { title: "Honest evidence", text: "We publish what worked and, where we can, what did not." },
];

export default function About() {
  return (
    <PageShell
      title="Our Mission"
      description="Global Women Rising unites women leaders worldwide to drive bold action, invest in equality, and create lasting change for women and girls everywhere."
      hero={{
        image: "/assets/hero-image.png",
        video: "/assets/women-smile.mp4",
        kicker: "About us",
        title: "Our mission",
        subtitle:
          "To unite and empower women leaders worldwide to drive bold action, invest in equality, and create lasting impact for women and girls everywhere.",
        showCTA: false,
      }}
    >
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
            <SectionHeading
              align="left"
              kicker="Who we are"
              title="A community with a long horizon"
              className="!mx-0"
            />

            <Reveal className="space-y-6">
              <p className="lede">
                Global Women Rising is an international community of visionary women leaders, changemakers and
                philanthropists working together to accelerate gender equality.
              </p>
              <p className="text-[17px] leading-relaxed text-muted-foreground">
                Through collaborative giving, mentorship and advocacy, we direct resources and influence toward
                initiatives that empower women and girls — from economic opportunity and education to health and
                leadership.
              </p>
              <p className="text-[17px] leading-relaxed text-muted-foreground">
                Founded in 2010, we have grown from a small group of committed philanthropists into a movement of more
                than 15,000 members across 85 countries, with over $250 million awarded in grants and more than two
                million lives reached.
              </p>
              <div className="hairline my-8" />
              <div className="grid grid-cols-2 gap-8">
                {[
                  { value: "2010", label: "Founded" },
                  { value: "85", label: "Countries" },
                  { value: "15,000+", label: "Members" },
                  { value: "$250M", label: "Granted" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-serif text-3xl font-light text-primary">{stat.value}</p>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[.2em] text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="surface-deep relative overflow-hidden py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            light
            kicker="What guides us"
            title="Four commitments we keep returning to"
          />
          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 90} className="glass-dark rounded-3xl p-7">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#f6b8a8]/15 text-[#f6b8a8]">
                  <Check className="h-4 w-4" />
                </span>
                <h3 className="mt-5 font-serif text-xl font-normal text-white">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{value.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            kicker="The people"
            title="Leadership team"
            lede="A small team, deliberately global, supported by regional leads in every country where we fund."
          />

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {leaders.map((leader, index) => (
              <Reveal key={leader.name} delay={index * 80} className="group text-center">
                <div className="relative mx-auto w-full overflow-hidden rounded-2xl">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    loading="lazy"
                    className="img-zoom h-64 w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08252e]/80 via-transparent to-transparent opacity-80" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-left">
                    <p className="font-serif text-lg leading-tight text-white">{leader.name}</p>
                    <p className="text-[10px] font-semibold uppercase tracking-[.16em] text-[#f6b8a8]">
                      {leader.title}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{leader.bio}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reports */}
      <section className="surface-soft py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <SectionHeading
            kicker="Accountability"
            title="Annual reports"
            lede="Where the money went, what it funded, and what changed. Published every year, in full."
          />
          <Reveal delay={120} className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/assets/downloaded/leadership-summit.jpg"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/15 bg-white/70 px-6 py-3.5 text-sm font-medium text-foreground backdrop-blur transition-all hover:-translate-y-0.5 hover:border-[#c6452c]/40 hover:text-[#c6452c]"
            >
              <Download className="h-4 w-4" /> 2025 Impact Report
            </a>
            <a
              href="/assets/downloaded/leadership-summit.jpg"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/15 bg-white/70 px-6 py-3.5 text-sm font-medium text-foreground backdrop-blur transition-all hover:-translate-y-0.5 hover:border-[#c6452c]/40 hover:text-[#c6452c]"
            >
              <Download className="h-4 w-4" /> 2024 Impact Report
            </a>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
