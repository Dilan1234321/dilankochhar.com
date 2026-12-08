/**
 * Experience, education, honors and presentations. Source: Dilan's résumé (public/resume.pdf),
 * with the Kochhar Foundation figures replaced by the site's confirmed numbers (his call,
 * 2026-12-07). Learning outcomes are only filled in where Dilan has said them himself.
 */

import type { SkillKey } from "@/lib/skills";

export type Capability = "engineering" | "data-science" | "product" | "design" | "leadership" | "education" | "growth";

export const CAPABILITIES: { key: Capability; label: string }[] = [
  { key: "engineering", label: "Engineering" },
  { key: "data-science", label: "Data science" },
  { key: "product", label: "Product" },
  { key: "design", label: "Design" },
  { key: "leadership", label: "Leadership" },
  { key: "education", label: "Education" },
  { key: "growth", label: "Growth & SEO" },
];

export type Experience = {
  slug: string;
  org: string;
  title: string;
  /** Extra titles held over time, newest first. */
  titles?: string[];
  start: string;
  end?: string;
  location: string;
  kind: "Professional" | "Campus";
  url?: string;
  /** "/logos/x.png" or a brand key for components/LinkLogo. Leave out to show the first letter. */
  logo?: string;
  summary: string;
  /** What Dilan did personally. */
  contributions: string[];
  /** Results of the wider team or organization, kept apart from personal contributions. */
  teamOutcomes?: string[];
  /** Only Dilan's own words. */
  learningOutcomes?: string[];
  capabilities: Capability[];
  /** Content IDs (lib/graph.ts) of related work. */
  related: string[];
};

export const experiences: Experience[] = [
  {
    slug: "dilly",
    logo: "/logos/dilly.png",
    org: "Dilly",
    title: "Founder, CEO & Engineer",
    start: "2026-03",
    location: "Tampa, FL",
    kind: "Professional",
    url: "https://trydilly.com",
    summary: "An iPhone and iPad app that teaches kids ages 5 to 11 to be AI-smart, not AI-dependent.",
    contributions: [
      "Designed and built Dilly single-handedly; it is live on the App Store.",
      "Launched Dilly as an AI career-prep app for college students, then pivoted to children's AI literacy.",
      "Recruited and managed marketing and cybersecurity interns.",
      "Reached the top 6 of the Harrington Foundation Summer Entrepreneurship Program and pitched Kevin Harrington and investors.",
    ],
    teamOutcomes: ["Earned pro bono trademark and copyright counsel from Holland & Knight through the Harrington program."],
    capabilities: ["product", "engineering", "design", "education", "leadership"],
    related: ["project:dilly", "story:why-i-built-dilly", "presentation:harrington-pitch-2026"],
  },
  {
    slug: "kvr-properties",
    org: "KVR Properties",
    title: "Artificial Intelligence Engineering Intern",
    start: "2025-06",
    end: "2025-08",
    location: "Fort Lauderdale, FL",
    kind: "Professional",
    summary: "The real estate firm's first-ever intern, serving as its sole AI engineer.",
    contributions: [
      "Selected as the firm's first-ever intern and its only AI engineer.",
      "Engineered an AI-driven predictive engine that processed a pipeline of 10,000+ applicants to forecast whether each would sign a lease, reaching 88% prediction accuracy.",
    ],
    capabilities: ["data-science", "engineering"],
    related: [],
  },
  {
    slug: "kochhar-foundation",
    org: "The Kochhar Education Foundation",
    title: "Co-Founder",
    start: "2022-12",
    location: "New York, NY",
    kind: "Professional",
    summary: "A charity I co-founded with my father, Roopak Kochhar, to bring computers to rural schools in India.",
    contributions: [
      "Co-founded the foundation at 17 and helped run its fundraising campaigns.",
      "Spoke at the Tamil Nadu Foundation's charity event in May 2024.",
      "Built the Kochhar Foundation Learning Hub, free K–12 learning resources for a computer classroom in Delhi.",
      "Leading the foundation's digital presence and SEO.",
    ],
    teamOutcomes: [
      "Raised $22,312, with donations matched 1:1 by Hearst Gives Back.",
      "Built three computer labs in rural Tamil Nadu with the Tamil Nadu Foundation, reaching 5,000 children.",
      "Recognized with a 2024 Hearst Gives Back Service Award, given to Roopak (Tony) Kochhar.",
    ],
    learningOutcomes: [
      "Access to technology is only half the job. The other half is teaching kids how to use it well, which is why I went on to build Dilly.",
    ],
    capabilities: ["leadership", "education", "growth"],
    related: [
      "story:kochhar-foundation-computers-rural-india",
      "story:tamil-nadu-foundation-digital-classrooms",
      "story:kochhar-foundation-learning-hub",
      "project:learning-hub",
      "project:kochhar-foundation-site",
      "presentation:tnf-charity-event-2024",
    ],
  },
  {
    slug: "utampa-data-science-ai-club",
    logo: "/logos/ut.png",
    org: "University of Tampa Data Science/AI Club",
    title: "President",
    titles: ["President (May 2026 – present)", "Secretary (May 2025 – May 2026)", "Treasurer (Feb – May 2025)"],
    start: "2025-05",
    location: "Tampa, FL",
    kind: "Campus",
    summary: "A campus club teaching students of every major to use AI in their education and careers.",
    contributions: [
      "Teaching 50 students of all majors to apply artificial intelligence to advance their education and careers.",
      "Directing advertising campaigns to grow the club's visibility and engagement.",
    ],
    capabilities: ["leadership", "education", "data-science"],
    related: ["presentation:data-science-ai-club-sessions"],
  },
  {
    slug: "utampa-mathematics-club",
    logo: "/logos/ut.png",
    org: "University of Tampa Mathematics Club",
    title: "Vice President",
    start: "2026-02",
    location: "Tampa, FL",
    kind: "Campus",
    summary: "The university's math club.",
    contributions: ["Leading weekly Calculus and Linear Algebra workshops for finance, economics and tech students."],
    capabilities: ["leadership", "education"],
    related: ["presentation:math-club-workshops"],
  },
  {
    slug: "alpha-kappa-psi",
    logo: "/logos/akpsi.png",
    org: "Alpha Kappa Psi, Phi Upsilon Chapter",
    title: "Chairman of Technology / Director of Digital Infrastructure",
    start: "2025-12",
    location: "Tampa, FL",
    kind: "Campus",
    url: "https://utampaakpsi.com",
    summary: "The University of Tampa chapter of the professional business fraternity.",
    contributions: ["Built and manage the website and database infrastructure for the 80+ member chapter."],
    capabilities: ["engineering", "leadership"],
    related: ["project:utampa-akpsi"],
  },
  {
    slug: "mu-epsilon-delta",
    logo: "/logos/med.png",
    org: "Mu Epsilon Delta",
    title: "Founding Student Government Representative",
    start: "2025-09",
    location: "Tampa, FL",
    kind: "Campus",
    url: "https://utampamed.com",
    summary: "The first pre-health fraternity at the University of Tampa.",
    contributions: [
      "Helping introduce the fraternity at UTampa and establish its student government presence.",
      "Teaching members to apply AI and data management tools in medicine.",
      "Built the chapter's website, with an admin panel officers use to keep it current.",
    ],
    capabilities: ["leadership", "education", "engineering"],
    related: ["project:mu-epsilon-delta"],
  },
];

export const education = {
  school: "University of Tampa",
  url: "https://www.ut.edu",
  logo: "/logos/ut.png",
  degree: "B.S. in Data Science",
  minors: ["Mathematics", "Marketing"],
  honors: "Studied in the Honors College",
  expected: "May 2028",
  location: "Tampa, FL",
};

/** The skills section of the résumé, as Dilan wrote it. Keys link to a skill page when there is one. */
export const RESUME_SKILLS: { group: string; items: { label: string; key?: SkillKey }[] }[] = [
  {
    group: "Languages",
    items: [
      { label: "Python", key: "python" },
      { label: "TypeScript", key: "ts" },
      { label: "JavaScript", key: "js" },
      { label: "SQL" },
      { label: "Swift", key: "swift" },
      { label: "HTML/CSS", key: "html" },
    ],
  },
  {
    group: "Web, Mobile & Cloud",
    items: [
      { label: "Next.js", key: "next" },
      { label: "React", key: "react" },
      { label: "React Native", key: "reactNative" },
      { label: "Expo", key: "expo" },
      { label: "Tailwind CSS", key: "tailwind" },
      { label: "FastAPI", key: "fastapi" },
      { label: "PostgreSQL", key: "postgres" },
      { label: "Vercel", key: "vercel" },
      { label: "Git" },
    ],
  },
  {
    group: "Data & AI",
    items: [
      { label: "Pandas", key: "pandas" },
      { label: "NumPy", key: "numpy" },
      { label: "Scikit-learn", key: "sklearn" },
      { label: "XGBoost", key: "xgboost" },
      { label: "Regression" },
      { label: "Visualization" },
      { label: "Claude API", key: "claude" },
      { label: "Vercel AI SDK", key: "aiSdk" },
    ],
  },
];

export const honors = [
  {
    title: "Top-6 Finalist, The Harrington Foundation Summer Entrepreneurship Program",
    date: "2026-07",
    detail: "Pitched Dilly to Kevin Harrington and investors; earned pro bono trademark and copyright counsel from Holland & Knight.",
    related: "experience:dilly",
  },
  {
    title: "2024 Hearst Gives Back Service Award (Community Champion)",
    date: "2024-03",
    detail: "Given to Roopak (Tony) Kochhar for the computer labs he and Dilan built with the Tamil Nadu Foundation.",
    related: "experience:kochhar-foundation",
    url: "https://www.hearst.com/-/meet-the-hearst-gives-back-service-awards-2024-honorees",
  },
];

export type Presentation = {
  slug: string;
  title: string;
  kind: "Poster" | "Talk" | "Pitch" | "Workshop series";
  date: string;
  /** Free text when there's no single date. */
  when?: string;
  host: string;
  topic: string;
  role: string;
  summary: string;
  photo?: { src: string; alt: string; width: number; height: number };
  /** Slides, posters or other files from the presentation. */
  materials?: { label: string; href: string; image?: string }[];
  /** A short clip from the talk, self-hosted (public/video). */
  video?: { src: string; poster: string; caption: string };
  /** More photos from the same event. */
  gallery?: { src: string; alt: string; width: number; height: number }[];
  related: string[];
};

export const presentations: Presentation[] = [
  {
    slug: "harrington-pitch-2026",
    title: "Pitching Dilly at the Harrington Foundation Summer Entrepreneurship Program",
    kind: "Pitch",
    date: "2026-07",
    when: "July 2026",
    host: "The Harrington Foundation Summer Entrepreneurship Program, at spARK Labs by ARK Invest",
    topic: "Why kids need to understand AI, and how Dilly teaches it",
    role: "Founder, pitching Dilly as a top-6 finalist",
    summary:
      "As one of six finalists, Dilan pitched Dilly to Kevin Harrington and investors, and earned pro bono trademark and copyright counsel from Holland & Knight.",
    photo: {
      src: "/photos/harrington-pitch-2026.jpg",
      alt: "Dilan Kochhar pitching Dilly at spARK Labs by ARK Invest during the Harrington Foundation Summer Entrepreneurship Program, July 2026.",
      width: 1280,
      height: 853,
    },
    gallery: [
      {
        src: "/photos/harrington-showcase-2026.jpg",
        alt: "Dilan Kochhar with Wendy LaTorre (left) and Kevin Harrington (right) at the Harrington Foundation Summer Entrepreneurship Program showcase, July 2026.",
        width: 1230,
        height: 820,
      },
    ],
    related: ["experience:dilly", "project:dilly"],
  },
  {
    slug: "decoding-stress-poster",
    title: "Decoding Stress: Predicting Mental States from Wearable Sensor Data Using Machine Learning",
    kind: "Poster",
    date: "2026-12",
    when: "Fall 2026",
    host: "University of Tampa, Fall 2026 Undergraduate Research Forum",
    topic: "Machine learning for stress detection from wearable sensors",
    role: "Co-author and co-presenter, with Cian McLaughlin; advised by Dr. Binod Rimal",
    summary:
      "A poster on whether Logistic Regression, Random Forest and XGBoost can tell stress from rest in people they have never seen, using Empatica E4 wristband signals.",
    photo: {
      src: "/research/stress-poster-2026.jpg",
      alt: "Dilan Kochhar and Cian McLaughlin with their poster at the University of Tampa's Fall 2026 Undergraduate Research Forum.",
      width: 1600,
      height: 900,
    },
    materials: [{ label: "View the poster (PDF)", href: "/research/decoding-stress-poster.pdf", image: "/research/decoding-stress-poster.jpg" }],
    related: ["research:stress-detection"],
  },
  {
    slug: "tnf-charity-event-2024",
    title: "Speaking at the Tamil Nadu Foundation charity event",
    kind: "Talk",
    date: "2024-05",
    host: "Tamil Nadu Foundation",
    topic: "Bringing computers to rural schools in Tamil Nadu",
    role: "Speaker",
    summary: "Dilan spoke at the Tamil Nadu Foundation's charity event after the Kochhar Foundation's first computer delivery.",
    video: {
      src: "/video/tnf-talk-2024.mp4",
      poster: "/video/tnf-talk-2024-poster.jpg",
      caption: "A clip from Dilan's talk at the Tamil Nadu Foundation's charity event, May 2024.",
    },
    related: ["experience:kochhar-foundation", "story:tamil-nadu-foundation-digital-classrooms"],
  },
  {
    slug: "math-club-workshops",
    title: "Calculus and Linear Algebra workshops",
    kind: "Workshop series",
    date: "2026-02",
    when: "Weekly, February 2026 – present",
    host: "University of Tampa Mathematics Club",
    topic: "Calculus and Linear Algebra for finance, economics and tech students",
    role: "Workshop lead, as Vice President",
    summary: "Weekly workshops that help finance, economics and tech students with Calculus and Linear Algebra.",
    related: ["experience:utampa-mathematics-club"],
  },
  {
    slug: "data-science-ai-club-sessions",
    title: "Applying AI to your education and career",
    kind: "Workshop series",
    date: "2025-05",
    when: "May 2025 – present",
    host: "University of Tampa Data Science/AI Club",
    topic: "Using artificial intelligence across majors",
    role: "Teaching as an officer, now President",
    summary: "Sessions teaching 50 students of all majors how to apply AI to advance their education and careers.",
    related: ["experience:utampa-data-science-ai-club"],
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "2025-06" -> "Jun 2025". */
export function formatMonth(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return m ? `${MONTHS[m - 1]} ${y}` : String(y);
}
export function formatRange(start: string, end?: string) {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "Present"}`;
}
