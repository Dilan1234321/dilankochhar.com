/**
 * Articles under /stories. Body blocks are plain paragraphs, or headings when
 * they start with "## ". Only publish facts Dilan has confirmed.
 */
export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO date
  /** Short label shown above the title, like "Dilly". */
  tag: string;
  /** Card and header image: a photo from /public, or the Dilly cover (logo and companions). */
  cover: { kind: "photo"; src: string; alt: string } | { kind: "dilly" };
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "kochhar-foundation-computers-rural-india",
    title: "How my dad and I brought computers to 5,000 kids in rural India when I was 17",
    description:
      "The story of the Kochhar Foundation: $22,312 raised, matched 1:1 by Hearst Gives Back, 30 laptops, 30 headsets and computer labs for rural schools in Tamil Nadu.",
    date: "2026-11-30",
    tag: "Kochhar Foundation",
    cover: { kind: "photo", src: "/foundation/kunnathur-students-2023.jpg", alt: "Students at Kunnathur High School in Tamil Nadu, India, in front of a Tamil Nadu Foundation banner for the computer distribution." },
    body: [
      "I was a 17-year-old high school junior when my dad, Roopak Kochhar, and I started a charity. We called it Shining Stars at first. Today it's the Kochhar Foundation. The idea was simple: raise money, buy computers, and put them in front of kids in rural India who had never used one.",
      "## The first campaign",
      "We started fundraising online and asked everyone we knew to share it. The first milestone was $1,100, and I remember posting about it like it was a dream come true. By the time we left for India, the first campaign had raised $5,113.",
      "## Buying the computers",
      "We made the roughly 6,000-mile trip to India and bought the equipment ourselves from local sellers: first 9 laptops and 9 headsets, then 21 more of each a few days later. Thirty laptops and thirty headsets in total.",
      "## Delivering them",
      "Then we took them to rural schools around Vellore, in Tamil Nadu, including Kunnathur High School. Some of these schools had stray dogs outside and bugs in every corner. In one classroom, the students were learning on the floor with the essentials: textbooks, a chalkboard and paper.",
      "The kids didn't need much convincing. At one school they got on the computers immediately and started playing with Paint 3D and Solitaire. At another, they were navigating the laptops like they had owned them for a year. Today our laptops and three computer labs reach 5,000 children.",
      "## Going bigger",
      "In March 2024, Hearst named my dad a Community Champion in its 2024 Hearst Gives Back Service Awards, picked from nearly 500 nominations, for the computer labs we built with the Tamil Nadu Foundation. Hearst's CEO announced it to the whole company, and you can read the write-up on Hearst's website.",
      "After the first trip, I spoke at the Tamil Nadu Foundation's charity event in May 2024. That July we ran a second campaign, raised $6,583, and used it to set up computer labs. Hearst Gives Back, from Hearst, matched donations 1:1, which brought the total raised to $22,312.",
      "In 2026 I built the Kochhar Foundation Learning Hub, a free site of K–12 learning resources organized by grade and subject, for a computer classroom in Delhi. It has no accounts, no payments and no tracking, because the point is that any kid can open it and start learning.",
      "## What it taught me",
      "Starting the foundation showed me a side of the world my own life had kept me from seeing. It also taught me that getting technology into kids' hands is only the first step. What matters next is teaching them to use it well, which is a big part of why I now build Dilly, an app that teaches kids how to be smart with AI instead of depending on it.",
    ],
  },
  {
    slug: "why-i-built-dilly",
    title: "Why I built Dilly: teaching kids to be smart with AI, not dependent on it",
    description:
      "Dilan Kochhar on why he founded Dilly, an iPhone and iPad app for kids ages 5 to 11 that teaches how AI works, after bringing computers to 5,000 kids in rural India.",
    date: "2026-12-07",
    tag: "Dilly",
    cover: { kind: "dilly" },
    body: [
      "When my dad and I started the Kochhar Foundation, the goal was access. We raised over $22,000, bought laptops and headsets, and brought computers and computer labs to rural schools in Tamil Nadu, India. Our three computer labs now reach 5,000 kids.",
      "What I learned is that access is only half the job. The other half is teaching kids how to use the technology well. A computer in a classroom changes nothing on its own. What matters is what the kids learn to do with it.",
      "## The technology every kid has now",
      "Today the technology every kid has access to is AI. It's on their parents' phones, in their schools and inside the apps they already use. And most of them are learning to depend on it instead of understanding it. They ask, it answers, and they never find out how it works or when it's wrong.",
      "I don't think the answer is keeping kids away from AI. I think the answer is teaching them how it works early, so they grow up using it as a tool and not as a crutch.",
      "## What Dilly does",
      "So in March 2026 I founded Dilly, an iPhone and iPad app for kids ages 5 to 11. Instead of talking to a chatbot, each child teaches their own companion. They train it, then build things with what it learned, and along the way they find out how AI actually works: it learns from examples, it can be wrong, and it's only as good as what it's taught.",
      "There's no chatbot and no AI inside the app. That's on purpose. Kids learn the ideas by doing the teaching themselves.",
      "## Why me",
      "I'm self-taught as an engineer, and I designed and built Dilly myself. I'm 20, which means I'm close enough to remember being a kid figuring out technology on my own, and old enough to see where it's heading. The foundation showed me what happens when kids get the right tools. Dilly is my attempt to give them the right understanding too.",
      "If you're a parent, teacher or school that wants to bring Dilly to your kids, I'd love to hear from you at dilan@hellodilly.com.",
    ],
  },
];

/** Newest first. */
export function sortedArticles() {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date));
}

/** Estimated reading time in minutes, at about 220 words a minute. */
export function readingMinutes(a: Article) {
  const words = a.body.join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
