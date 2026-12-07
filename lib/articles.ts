/**
 * Articles under /writing. Body blocks are plain paragraphs, or headings when
 * they start with "## ". Only publish facts Dilan has confirmed.
 */
export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO date
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "kochhar-foundation-computers-rural-india",
    title: "How my dad and I brought computers to 1,000+ kids in rural India when I was 17",
    description:
      "The story of the Kochhar Foundation: $22,312 raised, matched 1:1 by Hearst Gives Back, 30 laptops, 30 headsets and computer labs for rural schools in Tamil Nadu.",
    date: "2026-12-07",
    body: [
      "I was a 17-year-old high school junior when my dad, Roopak Kochhar, and I started a charity. We called it Shining Stars at first. Today it's the Kochhar Foundation. The idea was simple: raise money, buy computers, and put them in front of kids in rural India who had never used one.",
      "## The first campaign",
      "We started fundraising online and asked everyone we knew to share it. The first milestone was $1,100, and I remember posting about it like it was a dream come true. By the time we left for India, the first campaign had raised $5,113.",
      "## Buying the computers",
      "We made the roughly 6,000-mile trip to India and bought the equipment ourselves from local sellers: first 9 laptops and 9 headsets, then 21 more of each a few days later. Thirty laptops and thirty headsets in total.",
      "## Delivering them",
      "Then we took them to rural schools around Vellore, in Tamil Nadu, including Kunnathur High School. Some of these schools had stray dogs outside and bugs in every corner. In one classroom, the students were learning on the floor with the essentials: textbooks, a chalkboard and paper.",
      "The kids didn't need much convincing. At one school they got on the computers immediately and started playing with Paint 3D and Solitaire. At another, they were navigating the laptops like they had owned them for a year. More than 1,000 children now have access to that equipment.",
      "## Going bigger",
      "After the first trip, I spoke at the Tamil Nadu Foundation's charity event in May 2024. That July we ran a second campaign, raised $6,583, and used it to set up computer labs. Hearst Gives Back, from Hearst, matched donations 1:1, which brought the total raised to $22,312.",
      "In 2026 I built the Kochhar Foundation Learning Hub, a free site of K–12 learning resources organized by grade and subject, for a computer classroom in Delhi. It has no accounts, no payments and no tracking, because the point is that any kid can open it and start learning.",
      "## What it taught me",
      "Starting the foundation showed me a side of the world my own life had kept me from seeing. It also taught me that getting technology into kids' hands is only the first step. What matters next is teaching them to use it well, which is a big part of why I now build Dilly, an app that teaches kids how to be smart with AI instead of depending on it.",
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
