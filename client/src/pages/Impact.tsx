import PageShell from "@/components/PageShell";
import ImpactMetrics from "@/components/ImpactMetrics";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { Globe, TrendingUp, Users, Download, Quote } from "lucide-react";

const metrics = [
  { value: "15,000+", label: "Members worldwide" },
  { value: "$250M", label: "Grants awarded" },
  { value: "85", label: "Countries reached" },
  { value: "2M+", label: "Lives impacted" },
];

const caseStudies = [
  {
    title: "Economic Empowerment in Rural Kenya",
    description:
      "A $500,000 grant funded microloans and business training for 2,500 women entrepreneurs, creating sustainable income and transforming local economies.",
    impact: "2,500 women trained · 1,200 businesses launched",
    image: "/assets/downloaded/giving-circles.jpg",
  },
  {
    title: "Girls' Education in Southeast Asia",
    description:
      "Multi-year funding supports scholarships and mentorship helping 5,000 girls complete secondary education and pursue higher learning.",
    impact: "5,000 scholarships · 92% graduation rate",
    image: "/assets/downloaded/women-networking.jpg",
  },
  {
    title: "Women in Leadership",
    description:
      "A leadership program preparing women for board positions and executive roles across corporate and nonprofit sectors.",
    impact: "800 women trained · 350 board placements",
    image: "/assets/downloaded/mentorship-leadership.jpg",
  },
  {
    title: "Healthcare Access Initiative",
    description:
      "Partnerships with local clinics to provide maternal healthcare and family planning across three continents.",
    impact: "50,000 women served · 15 clinics established",
    image: "/assets/downloaded/Women-Conference.jpg",
  },
  {
    title: "Technology Skills Training",
    description:
      "Digital literacy and coding bootcamps helping women enter the tech workforce and start their own companies.",
    impact: "3,200 women trained · 85% job placement",
    image: "/assets/downloaded/women-mentoring.jpg",
  },
  {
    title: "Climate Action Leadership",
    description:
      "Supporting women-led environmental initiatives and clean energy projects that address climate change and create opportunity.",
    impact: "120 projects funded · 500,000 tons CO₂ reduced",
    image: "/assets/downloaded/climate-action-forum.jpg",
  },
];

const testimonials = [
  {
    quote:
      "This grant didn't just fund our program — it validated our approach and attracted additional funding from other sources.",
    author: "Dr. Amara Okafor",
    organization: "Women's Health Initiative, Nigeria",
  },
  {
    quote:
      "The mentorship I received accelerated my career by years and expanded my network across three continents.",
    author: "Priya Sharma",
    organization: "Technology entrepreneur, India",
  },
];

export default function Impact() {
  return (
    <PageShell
      title="Our Impact"
      description="Measured change: 15,000 members, $250M in grants, 85 countries and more than two million lives reached."
      hero={{
        image: "/assets/hero-image.png",
        video: "/assets/gathering.mp4",
        kicker: "Evidence",
        title: "Our impact",
        subtitle:
          "Measuring the change we create together — through data, and through the women who lived it.",
        showCTA: false,
      }}
    >
      <ImpactMetrics metrics={metrics} />

      <section className="py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading kicker="Global reach" title="Where the work happens" />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { Icon: Globe, value: "85", label: "Countries with active programs" },
              { Icon: TrendingUp, value: "250+", label: "Organizations funded" },
              { Icon: Users, value: "15,000+", label: "Active members" },
            ].map(({ Icon, value, label }, index) => (
              <Reveal key={label} delay={index * 100} className="glass rounded-3xl p-8 text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary/8 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-5 font-serif text-4xl font-light text-primary">{value}</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[.18em] text-muted-foreground">{label}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={150} className="mt-10 rounded-3xl border border-border/70 bg-white/60 p-8 text-center backdrop-blur">
            <p className="mx-auto max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
              Our members and programs span six continents — from rural villages to major metropolitan areas — creating
              impact where it is needed most, led by the women who live there.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="surface-soft py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            kicker="Case studies"
            title="What the money did"
            lede="Six programs, chosen because they can be measured and because they can be repeated."
          />
          <div className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study, index) => (
              <Reveal key={study.title} delay={index * 80} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/70 bg-white/70 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_32px_60px_-40px_rgba(11,51,63,.55)]">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={study.image}
                    alt={study.title}
                    loading="lazy"
                    className="img-zoom h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-xl font-normal leading-snug">{study.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{study.description}</p>
                  <p className="mt-5 rounded-xl bg-[#e8593f]/8 px-4 py-3 text-xs font-semibold uppercase tracking-[.08em] text-[#a93822]">
                    {study.impact}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-deep py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading light kicker="In their words" title="What partners say" />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.author} delay={index * 120} className="glass-dark rounded-3xl p-8">
                <Quote className="h-8 w-8 text-[#f6b8a8]/60" />
                <p className="mt-5 font-serif text-xl font-light leading-snug text-white/95">“{testimonial.quote}”</p>
                <div className="mt-7">
                  <p className="text-sm font-semibold text-white">{testimonial.author}</p>
                  <p className="text-xs text-white/55">{testimonial.organization}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <SectionHeading
            kicker="Accountability"
            title="Read the full report"
            lede="Programs, financials and the measurable impact of the last year — published in full."
          />
          <a
            href="/assets/downloaded/leadership-summit.jpg"
            className="btn-glow mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            <Download className="h-4 w-4" /> Download 2025 Impact Report
          </a>
        </div>
      </section>
    </PageShell>
  );
}
