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
  cover: { kind: "photo"; src: string; alt: string; /** Anchor the crop at the top left, for screenshots. */ topLeft?: boolean } | { kind: "dilly" };
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "kochhar-foundation-computers-rural-india",
    title: "How my dad and I brought computers to 6,000+ kids in rural India when I was 17",
    description:
      "The story of the Kochhar Foundation: $22,312 raised, matched 1:1 by Hearst Gives Back, 60 computers and six computer labs for rural schools in Tamil Nadu.",
    date: "2026-11-23",
    tag: "Kochhar Foundation",
    cover: { kind: "photo", src: "/foundation/kunnathur-students-2023.jpg", alt: "Students at Kunnathur High School in Tamil Nadu, India, in front of a Tamil Nadu Foundation banner for the computer distribution." },
    body: [
      "I was a 17-year-old high school junior when my dad, Roopak Kochhar, and I started a charity. We called it Shining Stars at first. Today it's the Kochhar Foundation. The idea was simple: raise money, buy computers, and put them in front of kids in rural India who had never used one.",
      "## The first campaign",
      "We started fundraising online and asked everyone we knew to share it. The first milestone was $1,100, and I remember posting about it like it was a dream come true. By the time we left for India, the first campaign had raised $5,113.",
      "## Buying the computers",
      "We made the roughly 6,000-mile trip to India and bought the equipment ourselves from local sellers: first 9 laptops and 9 headsets, then 21 more of each a few days later. Thirty laptops and thirty headsets on that first trip.",
      "## Delivering them",
      "Then we took them to rural schools around Vellore, in Tamil Nadu, including Kunnathur High School. Some of these schools had stray dogs outside and bugs in every corner. In one classroom, the students were learning on the floor with the essentials: textbooks, a chalkboard and paper.",
      "The kids didn't need much convincing. At one school they got on the computers immediately and started playing with Paint 3D and Solitaire. At another, they were navigating the laptops like they had owned them for a year. Today our laptops and six computer labs reach 6,000+ students.",
      "## Going bigger",
      "In March 2024, Hearst named my dad a Community Champion in its 2024 Hearst Gives Back Service Awards, picked from nearly 500 nominations, for the computer labs we built [with the Tamil Nadu Foundation](/stories/tamil-nadu-foundation-digital-classrooms). Hearst's CEO announced it to the whole company, and you can read the write-up on Hearst's website.",
      "After the first trip, I [spoke at the Tamil Nadu Foundation's charity event](/presentations/tnf-charity-event-2024) in May 2024. That July we ran a second campaign, raised $6,583, and used it to buy 30 more computers and set up computer labs, bringing the total to 60. Hearst Gives Back, from Hearst, matched donations 1:1, which brought the total raised to $22,312.",
      "In 2026 I built the [Kochhar Foundation Learning Hub](/stories/kochhar-foundation-learning-hub), a free site of K–12 learning resources organized by grade and subject, for a computer classroom in Delhi. It has no accounts, no payments and no tracking, because the point is that any kid can open it and start learning.",
      "## What it taught me",
      "Starting the foundation showed me a side of the world my own life had kept me from seeing. It also taught me that getting technology into kids' hands is only the first step. What matters next is teaching them to use it well, which is a big part of why I now build Dilly, an app that teaches kids how to be smart with AI instead of depending on it.",
    ],
  },
  {
    slug: "why-i-built-dilly",
    title: "Why I built Dilly: teaching kids to be smart with AI, not dependent on it",
    description:
      "Dilan Kochhar on why he founded Dilly, an iPhone and iPad app for kids ages 5 to 11 that teaches how AI works, after bringing computers to 6,000+ kids in rural India.",
    date: "2026-12-07",
    tag: "Dilly",
    cover: { kind: "dilly" },
    body: [
      "When my dad and I [started the Kochhar Foundation](/stories/kochhar-foundation-computers-rural-india), the goal was access. We raised over $22,000, bought laptops and headsets, and brought computers and computer labs to rural schools in Tamil Nadu, India. Our six computer labs now reach 6,000+ kids.",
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
  {
    slug: "kochhar-foundation-learning-hub",
    title: "Building the Kochhar Foundation Learning Hub: free learning for a classroom in Delhi",
    description:
      "Why Dilan Kochhar built a free K–12 learning site for a computer classroom in Delhi, India: 15 subjects, 36 hand-checked resources, English and Hindi, and no accounts, payments or tracking.",
    date: "2026-11-30",
    tag: "Kochhar Foundation",
    cover: { kind: "photo", src: "/foundation/learning-hub-2026.jpg", alt: "The home page of the Kochhar Foundation Learning Hub: Learn anything. For free.", topLeft: true },
    body: [
      "The first thing [the Kochhar Foundation](/experience/kochhar-foundation) taught me is that a computer on its own doesn't teach anyone anything. Once kids have the machine, the next question is what they open on it. In 2026 we were supporting a computer classroom in Delhi with students from Kindergarten all the way to Grade 12, and I wanted every one of them to have a good answer to that question.",
      "## The problem",
      "The internet is full of excellent free learning. Khan Academy, NASA, Code.org, the Smithsonian, NCERT and the Government of India all give away world-class material. But it's scattered, a lot of \"free\" sites turn out to be free trials, and a student shouldn't need to know where to look before they can start learning.",
      "## What I built",
      "So I built the Kochhar Foundation Learning Hub, a free website where a student picks their grade, picks a subject, and gets a short list of resources that actually work for them. It covers Kindergarten through Grade 12 and 15 subjects, from math and science to coding, history, economics and art. There's a section just for computer skills, and another for India's own learning platforms, like NCERT.",
      "There are no accounts, no payments and no sign-up. There's no tracking either: the site doesn't collect analytics on the kids who use it. It's built to work well on a phone, and some resources are in Hindi as well as English.",
      "## Every resource is checked by hand",
      "The hub only works if students can trust it, so every resource follows the same rules before it goes in. I visit the link myself and make sure it loads. I confirm it's genuinely free, not a paywall or a trial. I check that it's right for the grades it's listed under. And I link to the most useful page I can find, not just a home page. Right now there are 36 resources that passed.",
      "## Why it matters to me",
      "Our first projects were about getting computers into classrooms. The Learning Hub is about what happens after that. It's the same idea behind [Dilly](/stories/why-i-built-dilly): access is only half the job, and the other half is making sure kids learn something real with it.",
    ],
  },
  {
    slug: "tamil-nadu-foundation-digital-classrooms",
    title: "How we partnered with the Tamil Nadu Foundation to build digital classrooms in Vellore",
    description:
      "How Dilan Kochhar and his father worked with the Tamil Nadu Foundation's New York chapter to bring Chromebooks, headphones and speakers to three ABC schools in Vellore district, India.",
    date: "2026-11-16",
    tag: "Kochhar Foundation",
    cover: { kind: "photo", src: "/foundation/computer-labs-2024.jpg", alt: "Dilan Kochhar with students in a classroom in Tamil Nadu, India, in July 2024." },
    body: [
      "When my dad and I started raising money for computers, we didn't want to just drop off laptops and leave. We wanted them to end up in schools that could use them every day. That's why we worked with the Tamil Nadu Foundation.",
      "## Who the Tamil Nadu Foundation is",
      "[The Tamil Nadu Foundation](https://tnfusa.org) is a nonprofit that supports government schools in Tamil Nadu, India. Its ABC project adopts schools and helps them improve. As of August 2023, ABC was serving students in 95 schools across 29 districts. We worked through its New York chapter, which supports three ABC schools in Vellore district.",
      "## What we did together",
      "Each of those three schools received 10 Chromebooks, along with headphones and speakers, to set up a digital classroom. My dad and I raised the money, bought the equipment and set the computers up ourselves. Getting it all done took coordination between our donors, the New York chapter, the foundation's US board and its team in Chennai.",
      "## Being featured",
      "In August 2023, the Tamil Nadu Foundation wrote about the project in its newsletter, Eegai, under the headline \"NY brings digital learning to Vellore ABC schools.\" They called it the first project of its kind and said they hoped it would be the beginning of digital classrooms in all of their ABC schools. My dad told them the experience had \"changed us forever,\" and that's exactly how it felt.",
      "In May 2024, I [spoke at the Tamil Nadu Foundation's charity event](/presentations/tnf-charity-event-2024). That same year, Hearst recognized the work my dad and I did with the foundation with a 2024 Hearst Gives Back Service Award.",
      "## What I learned",
      "Partnering with an organization that already knew the schools made our work go further than it could have on its own. Today the computer labs we built together reach 6,000+ students. It's the biggest lesson I've taken into everything since, including Dilly: find the people who already know the problem, and build with them.",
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
