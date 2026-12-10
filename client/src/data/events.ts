export interface EventItem {
  title: string;
  /** Human-readable range shown in the card */
  date: string;
  /** ISO date used for sorting and the badge */
  startsAt: string;
  location: string;
  description: string;
  image: string;
  format: "In person" | "Virtual" | "Hybrid";
}

export const events: EventItem[] = [
  {
    title: "Leadership Summit 2027",
    date: "March 12â€“14, 2027",
    startsAt: "2027-03-12",
    location: "Nairobi, Kenya",
    format: "Hybrid",
    description:
      "Our flagship gathering returns with a smaller main stage and far more working sessions. Three days of strategy, peer review and matchmaking between members, mentors and grantee partners.",
    image: "/assets/GLB-Events1.png",
  },
  {
    title: "Giving Circle Mastery Workshop",
    date: "March 26, 2027",
    startsAt: "2027-03-26",
    location: "New York, USA",
    format: "In person",
    description:
      "A full day for new and experienced philanthropists: due diligence, impact measurement, and how to keep a circle alive past its second year. Includes a working lunch with established circle leads.",
    image: "/assets/GLB-Events2.png",
  },
  {
    title: "Women in Tech Mentorship Launch",
    date: "April 8, 2027",
    startsAt: "2027-04-08",
    location: "San Francisco, USA",
    format: "Hybrid",
    description:
      "The opening evening for our 2027 technology cohort, pairing 300 emerging leaders with executives from across the sector. Fireside conversation, breakout sessions, and the matching ceremony.",
    image: "/assets/GLB-Events3.png",
  },
  {
    title: "Global Impact Storytelling Series",
    date: "April 22, 2027",
    startsAt: "2027-04-22",
    location: "Online",
    format: "Virtual",
    description:
      "A monthly hour with grantee partners: what they built, what it cost, and what did not work. Q&A is live and unscripted.",
    image: "/assets/downloaded/mentorship-leadership.jpg",
  },
  {
    title: "Climate & Women's Leadership Forum",
    date: "May 20, 2027",
    startsAt: "2027-05-20",
    location: "Copenhagen, Denmark",
    format: "In person",
    description:
      "Where climate finance meets gender equality. Presentations from women-led environmental organizations, policy roundtables, and site visits to locally led sustainability projects.",
    image: "/assets/downloaded/climate-action-forum.jpg",
  },
  {
    title: "Advocacy Bootcamp: Policy Change Strategies",
    date: "June 9â€“10, 2027",
    startsAt: "2027-06-09",
    location: "Washington, D.C., USA",
    format: "In person",
    description:
      "Two days on how a bill actually moves: legislative process, coalition building, media engagement and grassroots organizing, with a live advocacy simulation on day two.",
    image: "/assets/downloaded/women-supporting.jpg",
  },
  {
    title: "Annual Impact Gala 2026",
    date: "December 4, 2026",
    startsAt: "2026-12-04",
    location: "London, UK",
    format: "In person",
    description:
      "Eight hundred members and partners gathered to celebrate the year's grantee organizations and raise new capital for 2027 programs.",
    image: "/assets/downloaded/leadership-summit.jpg",
  },
  {
    title: "Global Advocacy Workshop Series",
    date: "November 2026",
    startsAt: "2026-11-05",
    location: "Online",
    format: "Virtual",
    description:
      "Four sessions on policy analysis, coalition building, digital advocacy and measuring influence, reaching 1,500 participants across 65 countries.",
    image: "/assets/downloaded/advocacy-workshop.jpg",
  },
  {
    title: "Women's Economic Empowerment Conference",
    date: "October 15â€“16, 2026",
    startsAt: "2026-10-15",
    location: "Nairobi, Kenya",
    format: "In person",
    description:
      "Entrepreneurs, investors and development professionals on economic opportunity in emerging markets, with a marketplace of women-led businesses and investor pitch sessions.",
    image: "/assets/downloaded/Women-Conference.jpg",
  },
  {
    title: "Mentorship Program Graduation",
    date: "September 18, 2026",
    startsAt: "2026-09-18",
    location: "Toronto, Canada",
    format: "In person",
    description:
      "Celebrating the 2026 cohort: 300 mentorâ€“mentee pairs, success story presentations, and the launch of the alumni network.",
    image: "/assets/downloaded/mentorship-leadership.jpg",
  },
];

const now = new Date();

export const upcomingEvents = events
  .filter((event) => new Date(event.startsAt) >= now)
  .sort((a, b) => +new Date(a.startsAt) - +new Date(b.startsAt));

export const pastEvents = events
  .filter((event) => new Date(event.startsAt) < now)
  .sort((a, b) => +new Date(b.startsAt) - +new Date(a.startsAt));

export const featuredEvents = upcomingEvents.slice(0, 2);
