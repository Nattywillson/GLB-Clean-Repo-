import PageShell from "@/components/PageShell";

const sections = [
  {
    title: "What we collect",
    body: [
      "We collect what you give us: your name, email address, phone number and message when you contact us, apply for a role, or join a program. If you donate, our payment processor collects the billing details; we receive only the confirmation and the amount.",
      "We also collect basic, aggregated analytics — pages viewed, approximate region, device type — to understand what is useful.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "To reply to you, to administer membership and programs, to process donations, and to send the newsletter if you asked for it. We do not sell, rent or trade personal information.",
    ],
  },
  {
    title: "Email",
    body: [
      "You can unsubscribe from any email with one click. Transactional messages — a reply to your inquiry, a receipt, an event confirmation — are sent regardless of marketing preferences.",
    ],
  },
  {
    title: "Cookies",
    body: [
      "The site uses essential cookies for basic function and a small number of analytics cookies. The chat widget sets its own cookies when you open it. You can block cookies in your browser without losing access to the site.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "You may ask us for a copy of your data, ask us to correct it, or ask us to delete it. Write to privacy@globalwomenrising.org and we will respond within 30 days.",
    ],
  },
  {
    title: "Retention and security",
    body: [
      "Form submissions are retained for up to three years, or for as long as you remain a member. Data is stored with reputable providers under encryption in transit and at rest, and access is limited to staff who need it.",
    ],
  },
  {
    title: "Children",
    body: ["The site is not directed at children under 13, and we do not knowingly collect their data."],
  },
  {
    title: "Changes",
    body: [
      "If this policy changes materially, we will note the date below and, for members, send a short email explaining what changed.",
    ],
  },
];

export default function Privacy() {
  return (
    <PageShell
      title="Privacy Policy"
      description="How Global Women Rising collects, uses and protects your information."
    >
      <section className="pb-24 pt-36 md:pt-44">
        <div className="mx-auto max-w-3xl px-6">
          <p className="kicker">Legal</p>
          <h1 className="mt-5 font-serif text-4xl font-light md:text-5xl">Privacy policy</h1>
          <p className="mt-4 text-sm text-muted-foreground">Last updated: December 2026</p>

          <div className="mt-12 space-y-10">
            <p className="text-[17px] leading-relaxed text-muted-foreground">
              Global Women Rising is committed to protecting your privacy. This policy explains, in plain language,
              what we collect, why, and what you can ask us to do about it.
            </p>

            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-serif text-2xl font-normal">{section.title}</h2>
                <div className="mt-3 space-y-4">
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="text-[16px] leading-[1.8] text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            <div className="glass rounded-2xl p-6">
              <h2 className="font-serif text-xl font-normal">Questions</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Write to{" "}
                <a href="mailto:privacy@globalwomenrising.org" className="font-medium text-[#c6452c]">
                  privacy@globalwomenrising.org
                </a>{" "}
                and a person, not a form, will answer.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
