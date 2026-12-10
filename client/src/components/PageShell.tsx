import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import AmbientBackground from "@/components/AmbientBackground";
import usePageMeta from "@/hooks/usePageMeta";

interface PageShellProps {
  title: string;
  description?: string;
  image?: string;
  hero?: {
    image: string;
    video?: string;
    title: string;
    subtitle: string;
    kicker?: string;
    showCTA?: boolean;
    size?: "full" | "tall" | "compact";
    align?: "center" | "left";
  };
  children: ReactNode;
}

export default function PageShell({ title, description, image, hero, children }: PageShellProps) {
  usePageMeta({ title, description, image });

  return (
    <div className="relative min-h-screen">
      <AmbientBackground />
      <Navigation />
      {hero ? <Hero {...hero} /> : null}
      <main>{children}</main>
      <Footer />
    </div>
  );
}
