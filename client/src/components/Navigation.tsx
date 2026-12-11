import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/impact", label: "Impact" },
  { href: "/events", label: "Events" },
  { href: "/stories", label: "Stories" },
  { href: "/careers", label: "Careers" },
];

/** Routes that open on a dark hero image and can carry a transparent nav. */
const HERO_ROUTES = ["/", "/about", "/programs", "/impact", "/events", "/stories", "/get-involved", "/contact", "/careers"];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const overHero = HERO_ROUTES.includes(location) && !isScrolled;
  const light = overHero;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "border-b border-white/60 bg-[#faf7f2]/80 shadow-[0_18px_40px_-32px_rgba(11,51,63,.6)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      {/* Scrim so the nav stays legible over bright hero imagery */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-[#05202a]/70 via-[#05202a]/30 to-transparent transition-opacity duration-500 ${
          overHero ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="mx-auto max-w-7xl px-6">
        <div className={`flex items-center justify-between transition-all duration-500 ${isScrolled ? "h-16" : "h-20"}`}>
          <Link href="/" className="group flex items-center gap-3" data-testid="link-home">
            <span
              className={`grid h-10 w-10 place-items-center rounded-full transition-all duration-500 ${
                light ? "bg-white/15 ring-1 ring-white/30 backdrop-blur" : "bg-primary/8 ring-1 ring-primary/10"
              }`}
            >
              <img src="/assets/glb-logo.png" alt="" className="h-6 w-6 object-contain" />
            </span>
            <span className="flex flex-col leading-none">
              <span
                className={`font-serif text-[1.15rem] font-medium tracking-wide transition-colors ${
                  light ? "text-white" : "text-foreground"
                }`}
              >
                Global Women Rising
              </span>
              <span
                className={`mt-1 text-[9px] font-semibold uppercase tracking-[.32em] transition-colors ${
                  light ? "text-white/60" : "text-muted-foreground"
                }`}
              >
                Together we rise
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const active = location === link.href;
              return (
                <Link key={link.href} href={link.href} data-testid={`link-nav-${link.label.toLowerCase()}`}>
                  <span
                    className={`relative rounded-full px-4 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                      light
                        ? active
                          ? "text-white"
                          : "text-white/75 hover:text-white"
                        : active
                          ? "text-primary"
                          : "text-foreground/75 hover:text-primary"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-300 ${
                        active ? "scale-x-100" : "group-hover:scale-x-100"
                      }`}
                    />
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/contact">
              <span
                className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  light ? "text-white/80 hover:text-white" : "text-foreground/70 hover:text-primary"
                }`}
                data-testid="button-contact"
              >
                Contact
              </span>
            </Link>
            <Link href="/get-involved">
              <span
                className="btn-glow inline-flex items-center gap-1.5 rounded-full bg-[#e8593f] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(232,89,63,.9)] transition-transform duration-300 hover:-translate-y-0.5"
                data-testid="button-get-involved"
              >
                Get Involved
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className={`grid h-11 w-11 place-items-center rounded-full transition-colors lg:hidden ${
              light && !isMobileMenuOpen ? "bg-white/15 text-white ring-1 ring-white/25" : "bg-primary/8 text-primary ring-1 ring-primary/10"
            }`}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <div
        className={`fixed inset-0 top-0 z-40 transition-all duration-500 lg:hidden ${
          isMobileMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-[#0b3d4b]/95 backdrop-blur-xl" onClick={() => setIsMobileMenuOpen(false)} />
        <nav className="relative flex h-full flex-col justify-center gap-1 px-8 pt-20" aria-label="Mobile">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              data-testid={`link-mobile-${link.label.toLowerCase()}`}
            >
              <span
                className={`flex items-baseline justify-between border-b border-white/10 py-3 font-serif text-3xl font-light transition-all duration-500 ${
                  location === link.href ? "text-[#f6b8a8]" : "text-white/90"
                } ${isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                style={{ transitionDelay: `${80 + index * 45}ms` }}
              >
                {link.label}
                <span className="text-[10px] font-sans uppercase tracking-[.3em] text-white/30">
                  0{index + 1}
                </span>
              </span>
            </Link>
          ))}
          <div className="mt-8 flex flex-col gap-3">
            <Link href="/get-involved" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="flex items-center justify-center gap-2 rounded-full bg-[#e8593f] px-6 py-3.5 text-sm font-semibold text-white">
                Get Involved <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
            <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 text-sm font-medium text-white/90">
                Contact
              </span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
