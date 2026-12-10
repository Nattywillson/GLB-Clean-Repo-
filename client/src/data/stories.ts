export interface Story {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  author?: string;
  readTime: string;
  body: string[];
}

/**
 * Editorial content lives here for now. Swapping this file for a CMS query
 * later only changes how the array is produced.
 */
export const stories: Story[] = [
  {
    slug: "empowering-women-entrepreneurs",
    title: "Empowering Women Entrepreneurs in Rural Communities",
    excerpt:
      "How our giving circles funded microloans that transformed an entire village's economy and created sustainable opportunities for women-led businesses.",
    category: "Impact Story",
    date: "February 10, 2026",
    image: "/assets/downloaded/giving-circles.jpg",
    author: "Maria Rodriguez",
    readTime: "6 min read",
    body: [
      "When the Kibera giving circle first met, the plan was modest: fund ten microloans of $400 each. Eighteen months later, those ten loans have grown into a village-wide network of forty-one women-owned businesses, a shared savings fund, and the first cooperative shop in the district.",
      "The model is simple and stubbornly effective. Members pool resources, review proposals together, and commit to multi-year support instead of one-off grants. That continuity is what lets a woman move from a market stall to a storefront without taking on debt at 30 percent interest.",
      "What surprised our members most was the multiplier. Each loan carries an informal condition: train one other woman in the trade. That single habit turned ten businesses into a teaching economy, and it is now written into every giving circle we launch.",
      "The next phase is deliberately unglamorous â€” bookkeeping, inventory, and access to mobile banking. It is also the phase that decides whether a business survives its third year. Our members are funding it, one cohort at a time.",
    ],
  },
  {
    slug: "2026-mentorship-cohort",
    title: "Meet Our 2026 Mentorship Program Cohort",
    excerpt:
      "Introducing the inspiring leaders joining our global mentorship network this year and their stories of resilience and vision.",
    category: "Member Spotlight",
    date: "January 28, 2026",
    image: "/assets/downloaded/mentorship-leadership.jpg",
    author: "Josefina Clark",
    readTime: "5 min read",
    body: [
      "This year's cohort is our most geographically diverse yet: 240 mentees across 31 countries, paired with 190 mentors from the private, public and nonprofit sectors.",
      "The matching process is intentionally slow. Rather than an algorithm, each pair is proposed by a regional lead who knows both people, then confirmed in a short conversation about expectations, availability, and the kind of leader the mentee wants to become.",
      "Eighty-four percent of this year's mentees are the first in their families to hold a management role. That fact shapes the curriculum: alongside negotiation and board readiness, the program spends real time on sponsorship â€” who speaks your name in the room you are not in.",
      "Applications for the 2027 cohort open in September. Members in good standing are eligible for priority matching.",
    ],
  },
  {
    slug: "advocacy-wins-equal-pay",
    title: "Advocacy Wins: Policy Changes for Equal Pay",
    excerpt:
      "Our coordinated advocacy efforts led to new legislation in three countries, advancing equal pay for equal work.",
    category: "Advocacy",
    date: "January 15, 2026",
    image: "/assets/downloaded/advocacy-workshop.jpg",
    author: "Fatima Al-Rashid",
    readTime: "7 min read",
    body: [
      "Three years of patient coalition work produced a rare outcome this winter: pay transparency legislation passed in three countries within a single session.",
      "The strategy was the same in each place, adapted to local politics. Publish the data. Build a coalition wider than the usual suspects. Give legislators language they can defend at home. Then stay in the room long enough to shape the enforcement clause, which is where good laws usually die.",
      "Our members hosted 62 roundtables with employers and unions, and provided the wage-gap research that underpinned every bill. The result is not just disclosure but a requirement to close unexplained gaps within three years.",
      "The next fight is enforcement. Transparency without consequence is a press release, not a policy.",
    ],
  },
  {
    slug: "amina-journey",
    title: "From Refugee to Tech Leader: Amina's Journey",
    excerpt:
      "A member's inspiring story of overcoming adversity through education and mentorship to become a successful technology entrepreneur.",
    category: "Member Spotlight",
    date: "December 20, 2025",
    image: "/assets/downloaded/Women-Conference.jpg",
    author: "Editorial team",
    readTime: "8 min read",
    body: [
      "Amina arrived in Toronto at nineteen with two suitcases and a plan she had written on the back of a university brochure: study, work, build something that outlasts her.",
      "The gap between the plan and the reality was language, then credentials, then the quiet network that decides who gets the first interview. A mentor through our program translated that network into introductions, and the introductions into a first contract.",
      "Seven years later she runs a fifteen-person software company building scheduling tools for community clinics. She now mentors two women each year, and she hires the way she was hired: on evidence of work, not on the polish of a rÃ©sumÃ©.",
      "Her advice to new members is practical. 'Bring the specific problem you are stuck on. Mentors can help with a specific problem. They cannot help with a feeling.'",
    ],
  },
  {
    slug: "investing-girls-education",
    title: "Investing in Girls' Education Across Africa",
    excerpt:
      "A deep dive into our scholarship program that has enabled 5,000 girls to complete their education and pursue higher learning.",
    category: "Impact Story",
    date: "December 5, 2025",
    image: "/assets/downloaded/women-networking.jpg",
    author: "Li Wei Chen",
    readTime: "6 min read",
    body: [
      "Five thousand scholarships is a headline. The more useful number is 92 percent: the share of our scholars who complete secondary school, against a regional average closer to 60.",
      "The difference is not tuition alone. Our grants cover transport, uniforms, exam fees and a small stipend, because the most common reason a girl leaves school is not the fee. It is the hundred small costs around it.",
      "We also fund the school, not only the student: teacher training, sanitation, and a counselor for every 200 girls. Scholarships that ignore the institution around them tend to produce one graduating class and then nothing.",
      "The program is now in its ninth year, and its first cohort is entering the workforce. We are tracking them â€” not to prove the point, but to learn what support still matters at twenty-five.",
    ],
  },
  {
    slug: "reproductive-rights-coalition",
    title: "Building a Coalition for Reproductive Rights",
    excerpt:
      "How our advocacy network partnered with 50 organizations to protect and advance reproductive healthcare access.",
    category: "Advocacy",
    date: "November 18, 2025",
    image: "/assets/downloaded/women-supporting.jpg",
    author: "Fatima Al-Rashid",
    readTime: "5 min read",
    body: [
      "Fifty organizations, four time zones, one shared legislative calendar. The coalition works because it agreed early on what it would not fight about.",
      "Members coordinate on three things only: a common messaging guide, a shared evidence base, and a single list of legislative asks. Everything else stays local.",
      "That discipline produced results in the last session: funding restored for two clinic networks, and a legal aid fund for patients crossing state lines.",
      "Coalitions usually fail from exhaustion, not disagreement. Ours rotates convening duties every quarter, so no single organization carries the administrative load.",
    ],
  },
  {
    slug: "women-in-stem",
    title: "Women in STEM: Breaking Barriers Together",
    excerpt:
      "Celebrating the achievements of women in science, technology, engineering, and mathematics through our scholarship and mentorship programs.",
    category: "Impact Story",
    date: "October 30, 2025",
    image: "/assets/downloaded/women-networking.jpg",
    author: "Editorial team",
    readTime: "4 min read",
    body: [
      "The pipeline metaphor has always been slightly wrong. Women do not leak out of STEM in a steady trickle; they leave at two specific moments â€” the first promotion, and the first child.",
      "Our response targets those moments directly: a sponsorship program for the first promotion, and flexible research grants that cover childcare for the second.",
      "Of the 320 women in the current cohort, 78 percent have been promoted or moved into a lead investigator role within two years. That is the number we care about.",
    ],
  },
  {
    slug: "global-summit-2025",
    title: "Global Summit: Uniting Women Leaders Worldwide",
    excerpt:
      "Highlights from our annual summit where 500+ women leaders gathered to share insights, build partnerships, and plan for the future.",
    category: "Events",
    date: "October 15, 2025",
    image: "/assets/downloaded/leadership-summit.jpg",
    author: "Editorial team",
    readTime: "5 min read",
    body: [
      "Five hundred and twelve members from forty countries met over three days, and the most valuable sessions were the least formal: the breakfast tables organized by region, and the two-hour block with no agenda at all.",
      "The plenary commitments were concrete. Members pledged $4.1 million in new giving-circle capital, and 120 mentors signed up for the coming cohort before the closing session ended.",
      "Next year's summit moves to Nairobi, with a deliberately smaller main stage and more room for working sessions.",
    ],
  },
  {
    slug: "ukraine-initiative",
    title: "Supporting Women Through Crisis: Ukraine Initiative",
    excerpt:
      "How our emergency response fund provided critical support to women and families affected by conflict, ensuring safety and stability.",
    category: "Impact Story",
    date: "September 28, 2025",
    image: "/assets/downloaded/Women-Conference.jpg",
    author: "Li Wei Chen",
    readTime: "6 min read",
    body: [
      "Emergency funding is judged in days, not quarters. Within seventy-two hours of the fund opening, our partners had cash transfers moving to 1,200 women-led households.",
      "We deliberately routed money through women-led local organizations rather than international intermediaries. The overhead was higher and the reporting messier, and the money arrived roughly four times faster.",
      "Two years on, the fund has supported 14,000 women with cash assistance, childcare, legal aid and relocation support. The lesson we keep relearning: local leadership is not a nice-to-have in a crisis, it is the delivery mechanism.",
    ],
  },
];

export function getStory(slug: string): Story | undefined {
  return stories.find((story) => story.slug === slug);
}

export const storyCategories = ["All", ...Array.from(new Set(stories.map((story) => story.category)))];
