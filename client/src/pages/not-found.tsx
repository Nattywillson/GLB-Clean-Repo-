import { Link } from "wouter";
import PageShell from "@/components/PageShell";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <PageShell title="Page not found" description="That page has moved or never existed.">
      <section className="flex min-h-[70vh] items-center py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="font-serif text-[7rem] font-light leading-none text-[#e8593f]/20 md:text-[10rem]">404</p>
          <h1 className="mt-2 font-serif text-4xl font-light md:text-5xl">This page has wandered off</h1>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            The link may be old, or the page may have moved. The work, however, is still here.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/">
              <span className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#e8593f] px-7 text-sm font-semibold text-white">
                Back home <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <Link href="/stories">
              <span className="inline-flex h-12 items-center justify-center rounded-full border border-foreground/15 bg-white/60 px-7 text-sm font-medium backdrop-blur">
                Read the stories
              </span>
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
