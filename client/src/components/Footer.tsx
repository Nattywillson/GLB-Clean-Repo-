import { Link } from "wouter";
import { useState } from "react";
import { Facebook, Twitter, Instagram, Linkedin, ArrowRight, Check, Loader2 } from "lucide-react";
import { submitForm } from "@/lib/forms";

const columns = [
  {
    title: "About",
    links: [
      { label: "Our Mission", href: "/about" },
      { label: "Leadership Team", href: "/about" },
      { label: "Impact Reports", href: "/impact" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "Giving Circles", href: "/programs" },
      { label: "Mentorship", href: "/programs" },
      { label: "Advocacy", href: "/programs" },
      { label: "Grants & Investments", href: "/programs" },
    ],
  },
  {
    title: "Get Involved",
    links: [
      { label: "Volunteer", href: "/careers?filter=Volunteer" },
      { label: "Become a Mentor", href: "/get-involved" },
      { label: "Events", href: "/events" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/globalwomenrising", Icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com/globalwomenrising", Icon: Instagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/globalwomenrising", Icon: Linkedin },
  { label: "X", href: "https://twitter.com/globalwomenrising", Icon: Twitter },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [note, setNote] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    const result = await submitForm("newsletter", { email });
    if (result.ok) {
      setState("done");
      setEmail("");
      setNote(result.message);
    } else {
      setState("error");
      setNote(result.message);
    }
  };

  return (
    <footer className="relative overflow-hidden surface-deep">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#e8593f]/20 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#17687c]/40 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-20">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 ring-1 ring-white/20">
                <img src="/assets/glb-logo.png" alt="" className="h-7 w-7 object-contain" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-xl font-medium text-white">Global Women Rising</span>
                <span className="mt-1 text-[9px] font-semibold uppercase tracking-[.32em] text-white/50">
                  Together we rise
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
              An international community of women leaders, changemakers and philanthropists accelerating gender
              equality through collective giving, mentorship and advocacy.
            </p>

            <div className="mt-7 flex gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="font-serif text-lg font-medium text-white">{column.title}</h3>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>
                      <span className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <span className="h-px w-0 bg-[#f6b8a8] transition-all duration-300 group-hover:w-4" />
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 rounded-2xl border border-white/12 bg-white/[.06] p-7 backdrop-blur-md md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h3 className="font-serif text-2xl font-light text-white">Stories worth rising for</h3>
            <p className="mt-2 text-sm text-white/60">
              One thoughtful email a month: member stories, program updates, and ways to take part.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="flex w-full flex-col gap-2 sm:flex-row md:w-[26rem]">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (state !== "sending") setState("idle");
              }}
              placeholder="you@example.org"
              className="h-12 flex-1 rounded-full border border-white/20 bg-white/10 px-5 text-sm text-white placeholder:text-white/40 focus:border-white/50 focus:outline-none"
              data-testid="input-newsletter-email"
            />
            <button
              type="submit"
              disabled={state === "sending"}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#e8593f] px-6 text-sm font-semibold text-white transition-all hover:bg-[#d94e35] disabled:opacity-70"
              data-testid="button-newsletter-subscribe"
            >
              {state === "sending" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : state === "done" ? (
                <Check className="h-4 w-4" />
              ) : (
                <ArrowRight className="h-4 w-4" />
              )}
              {state === "done" ? "Subscribed" : "Subscribe"}
            </button>
          </form>
          {note && state !== "idle" ? (
            <p className={`text-xs md:col-span-2 ${state === "error" ? "text-[#f6b8a8]" : "text-white/55"}`}>{note}</p>
          ) : null}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/45 md:flex-row">
          <p>© {new Date().getFullYear()} Global Women Rising. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/contact">
              <span className="transition-colors hover:text-white/80" data-testid="link-footer-contact">Contact</span>
            </Link>
            <Link href="/privacy">
              <span className="transition-colors hover:text-white/80" data-testid="link-footer-privacy">Privacy</span>
            </Link>
            <Link href="/terms">
              <span className="transition-colors hover:text-white/80" data-testid="link-footer-terms">Terms</span>
            </Link>
          </div>
          <p className="text-white/35">Registered 501(c)(3) nonprofit</p>
        </div>
      </div>
    </footer>
  );
}
