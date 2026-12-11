import PageShell from "@/components/PageShell";

const sections = [
  {
    title: "Using this site",
    body: [
      "You may browse, share and quote this site for non-commercial purposes with attribution. The text, photography, video and marks belong to Global Women Rising or are used with permission.",
    ],
  },
  {
    title: "Membership and programs",
    body: [
      "Membership is subject to the program terms you accept when you join. Giving circle commitments are stated in writing before any transfer of funds, and are separate from general donations.",
    ],
  },
  {
    title: "Donations",
    body: [
      "Global Women Rising is a registered 501(c)(3) nonprofit. Donations are tax-deductible in the United States to the extent allowed by law. Unless a donor specifies otherwise, funds are allocated where the need is greatest.",
    ],
  },
  {
    title: "Events",
    body: [
      "Event registration is confirmed by email. We may photograph or record public sessions; if you prefer not to appear, tell a member of staff on the day and we will respect it.",
    ],
  },
  {
    title: "User content",
    body: [
      "If you submit a story, photograph or comment, you confirm you have the right to share it and grant us a non-exclusive licence to publish it with credit. You can withdraw it at any time by writing to us.",
    ],
  },
  {
    title: "Third-party links",
    body: [
      "We link to partner organizations and platforms. Their terms and privacy practices apply once you leave this site.",
    ],
  },
  {
    title: "Liability",
    body: [
      "The site is provided as is. To the extent permitted by law, Global Women Rising is not liable for indirect losses arising from use of the site. Nothing here limits liability that cannot be limited by law.",
    ],
  },
  {
    title: "Governing law",
    body: ["These terms are governed by the laws of the State of California, United States."],
  },
];

export default function Terms() {
  return (
    <PageShell title="Terms of Use" description="The terms that apply to using the Global Women Rising website, programs and donations.">
      <section className="pb-24 pt-36 md:pt-44">
        <div className="mx-auto max-w-3xl px-6">
          <p className="kicker">Legal</p>
          <h1 className="mt-5 font-serif text-4xl font-light md:text-5xl">Terms of use</h1>
          <p className="mt-4 text-sm text-muted-foreground">Last updated: December 2026</p>

          <div className="mt-12 space-y-10">
            <p className="text-[17px] leading-relaxed text-muted-foreground">
              These terms apply when you use globalwomenrising.org, join a program, register for an event, or donate.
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
              <h2 className="font-serif text-xl font-normal">Contact</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Questions about these terms:{" "}
                <a href="mailto:info@globalwomenrising.org" className="font-medium text-[#c6452c]">
                  info@globalwomenrising.org
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
