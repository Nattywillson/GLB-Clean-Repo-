import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Heart, Users, Megaphone, DollarSign, ArrowRight, Check } from "lucide-react";

const programs = [
  {
    icon: Heart,
    title: "Giving Circles",
    kicker: "Give together",
    description:
      "Groups of women pool resources to fund high-impact initiatives. Each circle focuses on specific causes or regions, so members learn together, make collective decisions, and amplify what any one of them could give alone.",
    image: "/assets/downloaded/giving-circles.jpg",
    features: [
      "Collaborative decision-making on grants",
      "Due diligence and impact measurement support",
      "Site visits and learning sessions",
      "Peer network of philanthropists",
    ],
  },
  {
    icon: Users,
    title: "Mentorship & Leadership",
    kicker: "Grow together",
    description:
      "One-to-one mentorship, leadership training, and board readiness for women stepping into bigger rooms. Matches are made by people who know both sides, not by an algorithm.",
    image: "/assets/downloaded/mentorship-action.jpg",
    features: [
      "Carefully matched one-to-one mentorship",
      "Leadership workshops and peer cohorts",
      "Board readiness and sponsorship",
      "Executive coaching for senior leaders",
    ],
  },
  {
    icon: Megaphone,
    title: "Advocacy Campaigns",
    kicker: "Speak together",
    description:
      "Coordinated campaigns that change policy, not just headlines. We bring research, coalitions and the patience to stay in the room until enforcement is written in.",
    image: "/assets/downloaded/advocacy-workshop.jpg",
    features: [
      "Policy research and wage-gap analysis",
      "Campaign strategy and coalition building",
      "Media training and thought leadership",
      "Partnerships with local organizations",
    ],
  },
  {
    icon: DollarSign,
    title: "Grants & Impact Investments",
    kicker: "Fund what works",
    description:
      "Multi-year grants and impact investments in organizations with measurable outcomes for women's economic empowerment, education, health and leadership.",
    image: "/assets/downloaded/leadership-summit.jpg",
    features: [
      "Rigorous, participatory selection",
      "Multi-year funding commitments",
      "Capacity building and technical support",
      "Impact tracking and public reporting",
    ],
  },
];

const steps = [
  { title: "Tell us what moves you", text: "A short conversation about the causes, regions and skills you care about." },
  { title: "Meet the community", text: "Join a circle, a cohort, or a campaign â€” whichever fits your life right now." },
  { title: "Do the work, together", text: "Decide on grants, mentor a leader, or take a policy ask to your representatives." },
  { title: "See what changed", text: "Every program reports back in plain language, twice a year." },
];

export default function Programs() {
  return (
    <PageShell
      title="Our Programs"
      description="Giving circles, mentorship, advocacy and grants â€” the four ways Global Women Rising mobilizes resources and influence for women and girls."
      hero={{
        image: "/assets/hero-image.png",
        video: "/assets/programs.mp4",
        kicker: "What we do",
        title: "Our programs",
        subtitle:
          "Strategic initiatives designed to mobilize resources, expertise and influence for lasting change â€” each one built to compound the others.",
        showCTA: false,
      }}
    >
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl space-y-24 px-6 md:space-y-32">
          {programs.map((program, index) => {
            const reversed = index % 2 === 1;
            return (
              <div
                key={program.title}
                className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${reversed ? "lg:[&>*:first-child]:order-2" : ""}`}
              >
                <Reveal direction={reversed ? "right" : "left"} className="relative">
                  <div className="overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-45px_rgba(11,51,63,.5)]">
                    <img
                      src={program.image}
                      alt={program.title}
                      loading="lazy"
                      className="h-[24rem] w-full object-cover md:h-[30rem]"
                    />
                  </div>
                  <div className="glass-strong absolute -bottom-6 left-6 rounded-2xl px-5 py-4">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-[#e8593f]/12 text-[#c6452c]">
                      <program.icon className="h-5 w-5" />
                    </span>
                  </div>
                </Reveal>

                <Reveal delay={100} direction={reversed ? "left" : "right"}>
                  <p className="kicker">{program.kicker}</p>
                  <h2 className="mt-5 font-serif text-4xl font-light leading-tight md:text-[2.9rem]">
                    {program.title}
                  </h2>
                  <p className="lede mt-5">{program.description}</p>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {program.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-foreground/80">
                        <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-[#e8593f]/10 text-[#c6452c]">
                          <Check className="h-3 w-3" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/get-involved">
                    <Button className="mt-9 h-12 rounded-full bg-primary px-7 text-sm font-semibold hover:bg-primary/90">
                      Learn how to participate <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section className="surface-soft py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            kicker="Getting started"
            title="Four steps, no pressure"
            lede="Most members start with one conversation and one commitment. You do not need to be a philanthropist to join â€” you need to care about the outcome."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 100} className="glass rounded-3xl p-7">
                <span className="font-serif text-4xl font-light text-[#e8593f]/50">0{index + 1}</span>
                <h3 className="mt-4 font-serif text-xl font-normal">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-deep relative overflow-hidden py-24">
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-4xl font-light text-white md:text-5xl">Join a program</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">
            Whether you want to give, mentor, advocate or lead, there is a place for you in this community.
          </p>
          <Link href="/get-involved">
            <span className="btn-glow mt-9 inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#e8593f] px-9 py-4 text-sm font-semibold text-white">
              Get started <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
