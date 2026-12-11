import { useMemo, useState } from "react";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Briefcase, MapPin, Clock, Heart, Loader2, Check, AlertCircle, ArrowRight } from "lucide-react";
import { submitForm } from "@/lib/forms";

interface Job {
  id: number;
  title: string;
  department: string;
  type: string;
  location: string;
  description: string;
  requirements: string[];
  careerPath: string;
}

const jobs: Job[] = [
  {
    id: 1,
    title: "Women's Crisis Support Counselor",
    department: "Support Services",
    type: "Full-time",
    location: "Remote/Hybrid",
    description:
      "Be the voice of hope in someone's hardest moment. Provide emotional support and crisis intervention for women experiencing trauma, domestic violence or mental health challenges.",
    requirements: ["Psychology or social work degree", "Crisis intervention training", "Empathy and active listening"],
    careerPath: "Counselor → Senior Counselor → Program Manager → Director of Support Services",
  },
  {
    id: 2,
    title: "Community Outreach Coordinator",
    department: "Outreach",
    type: "Full-time",
    location: "Field work",
    description:
      "Reach women in their own communities, organize support groups, and act as the bridge to resources that change lives.",
    requirements: ["Community development experience", "Cultural sensitivity", "Strong communication"],
    careerPath: "Coordinator → Senior Coordinator → Regional Manager → VP of Outreach",
  },
  {
    id: 3,
    title: "Trauma-Informed Care Specialist",
    department: "Healthcare",
    type: "Full-time",
    location: "On-site",
    description:
      "Design and deliver trauma-informed care programs for women survivors of abuse and violence.",
    requirements: ["Healthcare background", "Trauma-informed certification", "Program development"],
    careerPath: "Specialist → Lead Specialist → Program Director → Chief Medical Officer",
  },
  {
    id: 4,
    title: "Data Entry Clerk",
    department: "Administration",
    type: "Part-time",
    location: "Remote",
    description:
      "Keep the records that let us track our impact accurately and report honestly to members and funders.",
    requirements: ["Attention to detail", "Computer proficiency", "Data accuracy"],
    careerPath: "Clerk → Senior Clerk → Data Manager → Operations Director",
  },
  {
    id: 5,
    title: "Finance Manager",
    department: "Finance",
    type: "Full-time",
    location: "Hybrid",
    description:
      "Manage the finances that fund our programs, and make sure every dollar is traceable from donor to outcome.",
    requirements: ["Finance or accounting degree", "Budget management", "Financial analysis"],
    careerPath: "Manager → Senior Manager → Finance Director → CFO",
  },
  {
    id: 6,
    title: "Virtual Event Coordinator",
    department: "Events",
    type: "Part-time",
    location: "Remote",
    description:
      "Produce online gatherings that feel like rooms, not webinars — from the first invite to the follow-up.",
    requirements: ["Event planning experience", "Virtual platform fluency", "Creative thinking"],
    careerPath: "Coordinator → Senior Coordinator → Events Manager → Director of Events",
  },
  {
    id: 7,
    title: "Personal Assistant",
    department: "Administration",
    type: "Part-time",
    location: "Remote",
    description:
      "Keep our leadership focused on the work: scheduling, correspondence and the hundred small details that hold a week together.",
    requirements: ["Administrative experience", "Excellent communication", "Time management"],
    careerPath: "Assistant → Senior Assistant → Executive Assistant → Operations Manager",
  },
  {
    id: 8,
    title: "Chat Support Assistant",
    department: "Support Services",
    type: "Part-time",
    location: "Remote",
    description:
      "Be the first point of contact for women seeking help. A calm, clear reply can be the first step of someone's recovery.",
    requirements: ["Customer service experience", "Empathy", "Multi-tasking"],
    careerPath: "Assistant → Senior Assistant → Support Manager → Director of Support",
  },
  {
    id: 9,
    title: "Volunteer Crisis Hotline Operator",
    department: "Volunteer",
    type: "Volunteer",
    location: "Remote",
    description:
      "Answer the call when someone needs it most. Full training provided; shifts are three hours, twice a month.",
    requirements: ["Compassionate nature", "Good listening", "Availability for training"],
    careerPath: "Volunteer → Team Lead → Volunteer Coordinator → Program Manager",
  },
  {
    id: 10,
    title: "Women's Empowerment Workshop Facilitator",
    department: "Programs",
    type: "Part-time",
    location: "Various locations",
    description:
      "Lead workshops on self-esteem, financial literacy and life skills for women rebuilding their lives after trauma.",
    requirements: ["Workshop facilitation", "Women's issues knowledge", "Public speaking"],
    careerPath: "Facilitator → Senior Facilitator → Program Manager → Director of Programs",
  },
  {
    id: 11,
    title: "Volunteer Mentor",
    department: "Volunteer",
    type: "Volunteer",
    location: "Flexible",
    description:
      "Be a steady presence for a woman rebuilding hers. One hour a month, matched by region and ambition.",
    requirements: ["Life experience", "Mentoring skills", "Commitment to showing up"],
    careerPath: "Mentor → Senior Mentor → Mentor Coordinator → Program Director",
  },
  {
    id: 12,
    title: "Student Intern — Social Impact",
    department: "Student Programs",
    type: "Internship",
    location: "Remote/Hybrid",
    description:
      "Start your career by making a difference. Work across programs while contributing to work that matters.",
    requirements: ["Currently enrolled student", "Passion for women's rights", "Eagerness to learn"],
    careerPath: "Intern → Junior Associate → Program Coordinator → Director of Programs",
  },
];

const departments = ["All", ...Array.from(new Set(jobs.map((job) => job.department)))];

const HR_EMAIL = "hr@globalwomenrising.org";

/** Pre-filled mailto so the applicant's own mail app carries the details. */
function buildMailto(job: Job, form: { name: string; email: string; phone: string; message: string }) {
  const subject = `Job Application – ${job.title} – ${form.name}`;
  const body = [
    `Full name: ${form.name}`,
    `Email: ${form.email}`,
    `Phone: ${form.phone}`,
    `Position: ${job.title}`,
    `Department: ${job.department} · ${job.type} · ${job.location}`,
    "",
    "Why this role:",
    form.message,
  ].join("\n");

  return `mailto:${HR_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const PERSONAL_DOMAINS = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "icloud.com", "aol.com", "proton.me", "protonmail.com", "zoho.com", "mail.com", "yandex.com"];
const SCHOOL_HINTS = [".edu", ".k12", ".ac.", ".university", ".college", ".school", "student.", "alumni."];

function isStudentRole(title: string) {
  return title.toLowerCase().includes("student") || title.toLowerCase().includes("intern");
}

function isPersonalEmail(email: string) {
  const value = email.toLowerCase();
  if (PERSONAL_DOMAINS.some((domain) => value.endsWith(domain))) return true;
  return !SCHOOL_HINTS.some((hint) => value.includes(hint));
}

export default function Careers() {
  const [department, setDepartment] = useState("All");
  const [activeJob, setActiveJob] = useState<Job | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [note, setNote] = useState("");
  const [mailto, setMailto] = useState("");

  const filtered = useMemo(
    () => (department === "All" ? jobs : jobs.filter((job) => job.department === department)),
    [department],
  );

  const openJob = (job: Job) => {
    setActiveJob(job);
    setForm({ name: "", email: "", phone: "", message: "" });
    setState("idle");
    setNote("");
    setMailto("");
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!activeJob || state === "sending") return;

    if (isStudentRole(activeJob.title) && !isPersonalEmail(form.email)) {
      setState("error");
      setNote("Student roles require a personal email address (not a school or university address).");
      return;
    }

    // Open the applicant's mail app with everything filled in. Doing this
    // synchronously keeps it inside the click gesture, so browsers allow it.
    const link = buildMailto(activeJob, form);
    setMailto(link);
    window.location.href = link;

    setState("sending");
    const result = await submitForm("job-application", { ...form, role: activeJob.title });
    setNote(
      result.ok
        ? result.message
        : "We couldn't log this in our system, but your email will still reach the team.",
    );
    setState("sent");
  };

  return (
    <PageShell
      title="Careers & Volunteering"
      description="Open roles and volunteer opportunities at Global Women Rising — support services, outreach, programs and more."
      hero={{
        image: "/assets/hero-image.png",
        kicker: "Work with us",
        title: "Join our mission",
        subtitle:
          "Every role here touches a life. Every application could be the start of someone's healing. Bring your compassion and your craft.",
        showCTA: false,
      }}
    >
      <section className="py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            align="left"
            kicker="Open positions"
            title="Where you could make a difference"
            className="!mx-0"
          />

          <div className="mt-10 flex flex-wrap gap-2">
            {departments.map((item) => (
              <button
                key={item}
                onClick={() => setDepartment(item)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[.12em] transition-all ${
                  department === item
                    ? "bg-primary text-primary-foreground shadow"
                    : "border border-foreground/10 bg-white/60 text-muted-foreground backdrop-blur hover:border-[#c6452c]/30 hover:text-[#c6452c]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((job, index) => (
              <Reveal
                key={job.id}
                delay={(index % 3) * 80}
                className="group flex h-full flex-col rounded-3xl border border-white/70 bg-white/70 p-7 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-40px_rgba(11,51,63,.5)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-xl font-normal leading-snug">{job.title}</h3>
                  {job.type === "Volunteer" ? <Heart className="h-5 w-5 flex-none text-[#e8593f]" /> : null}
                </div>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] font-medium uppercase tracking-[.1em] text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5" /> {job.department}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" /> {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" /> {job.type}
                  </span>
                </div>

                <p className="mt-4 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {job.description}
                </p>

                <button
                  onClick={() => openJob(job)}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#c6452c]"
                >
                  Apply now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="py-20 text-center text-muted-foreground">No roles in this department right now.</p>
          ) : null}
        </div>
      </section>

      <section className="surface-soft py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="glass-strong rounded-[2rem] p-10 text-center md:p-14">
            <h2 className="font-serif text-3xl font-light md:text-4xl">Not seeing your role?</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
              We keep a small file of people we would love to work with. Send a note about what you do and how you would
              like to help, and we will keep it on hand.
            </p>
            <a
              href="mailto:hr@globalwomenrising.org?subject=Introduction"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e8593f] px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Write to our team <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <Dialog open={Boolean(activeJob)} onOpenChange={(open) => !open && setActiveJob(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl font-normal">
              Apply: {activeJob?.title}
            </DialogTitle>
            <DialogDescription>
              {activeJob?.department} · {activeJob?.location} · {activeJob?.type}
            </DialogDescription>
          </DialogHeader>

          {state === "sent" ? (
            <div className="py-6 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#e8593f]/10 text-[#c6452c]">
                <Check className="h-6 w-6" />
              </span>
              <p className="mt-4 font-serif text-xl">Your email is ready to send</p>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                We opened your mail app with your details filled in for{" "}
                <span className="font-medium text-foreground">{HR_EMAIL}</span>. Just press send. If it didn't open,
                use the button below.
              </p>
              {mailto ? (
                <a
                  href={mailto}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#e8593f] px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                >
                  Open email again <ArrowRight className="h-4 w-4" />
                </a>
              ) : null}
              <p className="mt-4 text-[11px] text-muted-foreground">{note}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="rounded-xl bg-muted/60 p-4 text-xs leading-relaxed text-muted-foreground">
                <p className="font-medium text-foreground">Career path</p>
                <p className="mt-1">{activeJob?.careerPath}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="apply-name">Full name</Label>
                  <Input
                    id="apply-name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="apply-phone">Phone</Label>
                  <Input
                    id="apply-phone"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="apply-email">Email</Label>
                <Input
                  id="apply-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1.5"
                />
                {activeJob && isStudentRole(activeJob.title) ? (
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    Student roles: please use a personal email, not a school address.
                  </p>
                ) : null}
              </div>

              <div>
                <Label htmlFor="apply-message">Why this role?</Label>
                <Textarea
                  id="apply-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1.5"
                  placeholder="A short note about your experience and what draws you to this work…"
                />
              </div>

              <Button
                type="submit"
                disabled={state === "sending"}
                className="h-11 w-full rounded-full bg-[#e8593f] text-sm font-semibold text-white hover:bg-[#d94e35]"
              >
                {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : "Continue to email"}
              </Button>

              {note && state === "error" ? (
                <p className="flex items-start gap-2 text-xs text-destructive">
                  <AlertCircle className="mt-0.5 h-4 w-4 flex-none" /> {note}
                </p>
              ) : null}

              <p className="text-center text-[11px] text-muted-foreground">
                Prefer email? Write to{" "}
                <a href="mailto:hr@globalwomenrising.org" className="font-medium text-[#c6452c]">
                  hr@globalwomenrising.org
                </a>
              </p>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}
