import { useState } from "react";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, MapPin, Phone, Loader2, Check, AlertCircle, Clock } from "lucide-react";
import { submitForm } from "@/lib/forms";

const offices = [
  {
    title: "US Office",
    lines: ["18 W Lake Ave A", "Watsonville, CA 95076", "United States"],
  },
  {
    title: "Canada Office",
    lines: ["1920 Yonge St, bureau 302", "Toronto, ON M4S 3E2", "Canada"],
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [note, setNote] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (state === "sending") return;
    setState("sending");
    const result = await submitForm("contact", formData);
    setNote(result.message);
    if (result.ok) {
      setState("sent");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } else {
      setState("error");
    }
  };

  return (
    <PageShell
      title="Contact Us"
      description="Questions about programs, membership or partnership? Reach the Global Women Rising team."
      hero={{
        image: "/assets/hero-image.png",
        video: "/assets/home.mp4",
        kicker: "Say hello",
        title: "Contact us",
        subtitle:
          "Questions about our programs, membership or how to get involved? We read every message and reply within two working days.",
        showCTA: false,
        size: "compact",
      }}
    >
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
            <Reveal>
              <form onSubmit={handleSubmit} className="glass-strong space-y-5 rounded-[2rem] p-7 md:p-10">
                <div>
                  <p className="kicker">Send a message</p>
                  <h2 className="mt-4 font-serif text-3xl font-light">How can we help?</h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="contact-name">Full name</Label>
                    <Input
                      id="contact-name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="mt-2 h-11 bg-white/80"
                      data-testid="input-contact-name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contact-email">Email address</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="mt-2 h-11 bg-white/80"
                      data-testid="input-contact-email"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="contact-subject">Subject</Label>
                  <Select
                    value={formData.subject}
                    onValueChange={(value) => setFormData({ ...formData, subject: value })}
                  >
                    <SelectTrigger id="contact-subject" className="mt-2 h-11 bg-white/80" data-testid="select-contact-subject">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General inquiry</SelectItem>
                      <SelectItem value="membership">Membership</SelectItem>
                      <SelectItem value="programs">Programs</SelectItem>
                      <SelectItem value="events">Events</SelectItem>
                      <SelectItem value="press">Press & media</SelectItem>
                      <SelectItem value="partnership">Partnership</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us what you're working on…"
                    rows={6}
                    required
                    className="mt-2 bg-white/80"
                    data-testid="textarea-contact-message"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={state === "sending"}
                  className="btn-glow h-12 w-full rounded-full bg-[#e8593f] text-sm font-semibold text-white hover:bg-[#d94e35]"
                  data-testid="button-contact-submit"
                >
                  {state === "sending" ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending…
                    </>
                  ) : state === "sent" ? (
                    <>
                      <Check className="mr-2 h-4 w-4" /> Message sent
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

            <div>
              <SectionHeading align="left" kicker="Reach us" title="Contact information" className="!mx-0" />

              <div className="mt-8 space-y-4">
                <Reveal delay={60} className="glass flex gap-4 rounded-2xl p-6">
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-[#e8593f]/10 text-[#c6452c]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">Email</h3>
                    <a href="mailto:info@globalwomenrising.org" className="mt-1 block text-sm text-muted-foreground hover:text-[#c6452c]">
                      info@globalwomenrising.org
                    </a>
                    <a href="mailto:hr@globalwomenrising.org" className="block text-sm text-muted-foreground hover:text-[#c6452c]">
                      hr@globalwomenrising.org
                    </a>
                  </div>
                </Reveal>

                <Reveal delay={120} className="glass flex gap-4 rounded-2xl p-6">
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-[#e8593f]/10 text-[#c6452c]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">Phone</h3>
                    <a href="tel:+15551234567" className="mt-1 block text-sm text-muted-foreground hover:text-[#c6452c]">
                      +1 (555) 123-4567
                    </a>
                    <p className="text-xs text-muted-foreground">Mon–Fri, 9am–5pm EST</p>
                  </div>
                </Reveal>

                {offices.map((office, index) => (
                  <Reveal key={office.title} delay={180 + index * 60} className="glass flex gap-4 rounded-2xl p-6">
                    <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-[#e8593f]/10 text-[#c6452c]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold">{office.title}</h3>
                      {office.lines.map((line) => (
                        <p key={line} className="text-sm text-muted-foreground">
                          {line}
                        </p>
                      ))}
                    </div>
                  </Reveal>
                ))}

                <Reveal delay={300} className="flex items-center gap-3 rounded-2xl border border-dashed border-foreground/15 px-5 py-4 text-xs text-muted-foreground">
                  <Clock className="h-4 w-4 flex-none text-[#c6452c]" />
                  We reply to every message within two working days.
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
