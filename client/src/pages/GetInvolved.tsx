import { useRef, useState } from "react";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart, Users, UserPlus, Calendar, Loader2, Check, AlertCircle, ArrowRight } from "lucide-react";
import { submitForm } from "@/lib/forms";

const ways = [
  {
    icon: Heart,
    title: "Join a giving circle",
    description:
      "Pool resources with other philanthropists, learn together about effective giving, and decide where the money goes.",
    interest: "giving-circle",
    cta: "Express interest",
  },
  {
    icon: UserPlus,
    title: "Become a mentor",
    description:
      "Share your experience with an emerging leader through a structured, well-supported mentorship match.",
    interest: "mentor",
    cta: "Apply as mentor",
  },
  {
    icon: Users,
    title: "Volunteer",
    description:
      "Contribute your skills and time to programs, events and advocacy campaigns, remotely or locally.",
    interest: "volunteer",
    cta: "See opportunities",
  },
  {
    icon: Calendar,
    title: "Host an event",
    description:
      "Organize a chapter meeting, fundraiser or awareness event. We bring the format, speakers and follow-up.",
    interest: "host-event",
    cta: "Start planning",
  },
];

const faqs = [
  {
    q: "Do I need to be a philanthropist to join?",
    a: "No. Giving circles set their own contribution levels, and many members begin with time rather than money — mentoring, volunteering, or hosting.",
  },
  {
    q: "How much time does membership take?",
    a: "Most members spend two to four hours a month. Circles meet quarterly; mentorship pairs set their own rhythm.",
  },
  {
    q: "Is my contribution tax-deductible?",
    a: "Yes. Global Women Rising is a registered 501(c)(3) nonprofit, and grants are made through a documented, audited process.",
  },
];

export default function GetInvolved() {
  const formRef = useRef<HTMLDivElement | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", interest: "", message: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [note, setNote] = useState("");

  const chooseWay = (interest: string) => {
    setFormData((prev) => ({ ...prev, interest }));
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (state === "sending") return;
    setState("sending");
    const result = await submitForm("get-involved", formData);
    setNote(result.message);
    if (result.ok) {
      setState("sent");
      setFormData({ name: "", email: "", interest: "", message: "" });
    } else {
      setState("error");
    }
  };

  return (
    <PageShell
      title="Get Involved"
      description="Join a giving circle, become a mentor, volunteer, or host an event. There are many ways to contribute to gender equality."
      hero={{
        image: "/assets/hero-image.png",
        video: "/assets/programs.mp4",
        kicker: "Take part",
        title: "Get involved",
        subtitle:
          "Join a global community of women leaders, changemakers and philanthropists. Contribute your time, expertise or resources — whichever fits your life right now.",
        showCTA: false,
      }}
    >
      <section className="py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            kicker="Ways to participate"
            title="Start where you are"
            lede="Every path leads to the same place: women and girls with more control over their own futures."
          />

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {ways.map((way, index) => (
              <Reveal
                key={way.title}
                delay={index * 90}
                className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-40px_rgba(11,51,63,.5)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#e8593f]/10 text-[#c6452c]">
                  <way.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-serif text-2xl font-normal">{way.title}</h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">{way.description}</p>
                <button
                  onClick={() => chooseWay(way.interest)}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#c6452c]"
                >
                  {way.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section ref={formRef} className="surface-soft py-24 md:py-28" id="express-interest">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
            <div>
              <SectionHeading
                align="left"
                kicker="Express your interest"
                title="Tell us a little about you"
                lede="We read every message. A member of the team will reply within two working days with the next step."
                className="!mx-0"
              />
              <div className="mt-10 space-y-4">
                {[
                  "No obligation, no membership fee to start",
                  "Matched by region, sector and availability",
                  "Reply within two working days",
                ].map((line) => (
                  <p key={line} className="flex items-center gap-3 text-sm text-foreground/75">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-[#e8593f]/10 text-[#c6452c]">
                      <Check className="h-3 w-3" />
                    </span>
                    {line}
                  </p>
                ))}
              </div>
            </div>

            <Reveal direction="right">
              <form
                onSubmit={handleSubmit}
                className="glass-strong space-y-5 rounded-[2rem] p-7 md:p-9"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name">Full name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="mt-2 h-11 bg-white/80"
                      data-testid="input-name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="mt-2 h-11 bg-white/80"
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="interest">Area of interest</Label>
                  <Select
                    value={formData.interest}
                    onValueChange={(value) => setFormData({ ...formData, interest: value })}
                  >
                    <SelectTrigger id="interest" className="mt-2 h-11 bg-white/80" data-testid="select-interest">
                      <SelectValue placeholder="Select your primary interest" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="giving-circle">Join a giving circle</SelectItem>
                      <SelectItem value="mentor">Become a mentor</SelectItem>
                      <SelectItem value="volunteer">Volunteer</SelectItem>
                      <SelectItem value="host-event">Host an event</SelectItem>
                      <SelectItem value="advocacy">Advocacy</SelectItem>
                      <SelectItem value="other">Something else</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="message">Tell us more</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Your background, what you'd like to contribute, and what you're hoping to find…"
                    rows={5}
                    required
                    className="mt-2 bg-white/80"
                    data-testid="textarea-message"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={state === "sending"}
                  className="btn-glow h-12 w-full rounded-full bg-[#e8593f] text-sm font-semibold text-white hover:bg-[#d94e35]"
                  data-testid="button-submit"
                >
                  {state === "sending" ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending…
                    </>
                  ) : state === "sent" ? (
                    <>
                      <Check className="mr-2 h-4 w-4" /> Sent
                    </>
                  ) : (
                    "Send message"
                  )}
                </Button>

                {note && state !== "idle" ? (
                  <p
                    className={`flex items-start gap-2 text-sm ${
                      state === "error" ? "text-destructive" : "text-muted-foreground"
                    }`}
                  >
                    {state === "error" ? <AlertCircle className="mt-0.5 h-4 w-4 flex-none" /> : null}
                    {note}
                  </p>
                ) : null}
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading kicker="Questions" title="Good to know" />
          <div className="mt-12 space-y-4">
            {faqs.map((faq, index) => (
              <Reveal key={faq.q} delay={index * 80} className="glass rounded-2xl p-6">
                <h3 className="font-medium text-foreground">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
