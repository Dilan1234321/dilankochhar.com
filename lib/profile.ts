/**
 * Who Dilan is, in one place. The About page, the site-wide structured data and
 * llms.txt all describe him the same way, so search engines and AI assistants see
 * one consistent set of facts. Every fact here is verified; do not add numbers
 * that are not.
 */
import { DILLY_EMAIL, EMAIL, GITHUB, LINKEDIN, dilly } from "./content";

export const SITE = "https://www.dilankochhar.com";
export const PERSON_ID = `${SITE}/#person`;
export const DILLY_ID = `${SITE}/#dilly`;
export const FOUNDATION_ID = `${SITE}/#kochhar-foundation`;

export const INSTAGRAM = "https://www.instagram.com/dilankochhar/";
export const PRODUCT_HUNT = "https://www.producthunt.com/@dilan_kochhar";
export const FOUNDATION_INSTAGRAM = "https://www.instagram.com/thekochharfoundation/";

/** The sentence every profile and summary should open with. */
export const ONE_LINER =
  "Dilan Kochhar is a 20-year-old, self-taught educational entrepreneur and the founder of Dilly, an app that teaches kids how to be smart with AI instead of depending on it.";

export const SHORT_BIO =
  "Dilan Kochhar is a 20-year-old, self-taught educational entrepreneur. At 17, he and his father co-founded the Kochhar Foundation, which has raised over $22,000, with donations matched 1:1 by Hearst Gives Back, to bring computers and computer labs to rural schools in India, reaching more than 1,000 children. In 2026 he founded Dilly, an app that teaches kids how to be smart with AI instead of depending on it.";

/** Timeline of the Kochhar Foundation. Add `photo` (a file in /public and its pixel size) to show a picture. */
export const foundationTimeline: { date: string; text: string; photo?: { src: string; alt: string; width: number; height: number } }[] = [
  {
    date: "December 2022",
    text: "Co-founded the Kochhar Foundation, first called Shining Stars, with his father, Roopak Kochhar, as a 17-year-old high school junior.",
  },
  {
    date: "Summer 2023",
    text: "Raised $5,113 in the first campaign and bought 30 laptops and 30 headsets from local sellers in India.",
    photo: { src: "/foundation/buying-laptops-2023.jpg", alt: "At a computer shop in India, buying laptops for rural schools.", width: 574, height: 416 },
  },
  {
    date: "August 2023",
    text: "Delivered them by hand to rural schools around Vellore, Tamil Nadu, including Kunnathur High School, reaching more than 1,000 children. Some had been taking classes on the floor with only textbooks and a chalkboard.",
    photo: { src: "/foundation/kunnathur-2023.jpg", alt: "Celebrating with students at Kunnathur High School in Tamil Nadu, India.", width: 728, height: 532 },
  },
  {
    date: "May 2024",
    text: "Spoke at the Tamil Nadu Foundation's charity event.",
  },
  {
    date: "July 2024",
    text: "Raised $6,583 in a second campaign and set up computer labs in the schools.",
    photo: { src: "/foundation/computer-labs-2024.jpg", alt: "Dilan Kochhar with students in a classroom in Tamil Nadu, India, in July 2024.", width: 572, height: 709 },
  },
  {
    date: "Matched",
    text: "Hearst Gives Back, from Hearst, matched donations 1:1, bringing the total raised to $22,312.",
  },
  {
    date: "2026",
    text: "Built the Kochhar Foundation Learning Hub, free K–12 learning resources for a computer classroom in Delhi, with no accounts, payments or tracking.",
  },
];

export const quickFacts: { label: string; value: string }[] = [
  { label: "Known for", value: "Educational entrepreneurship: Dilly and the Kochhar Foundation" },
  { label: "Age", value: "20" },
  { label: "Founder of", value: "Dilly (founded March 2026)" },
  { label: "Co-founder of", value: "The Kochhar Foundation (founded December 2022, with Roopak Kochhar)" },
  { label: "Raised for charity", value: "$22,312, matched 1:1 by Hearst Gives Back" },
  { label: "Children reached", value: "More than 1,000, in rural schools in Tamil Nadu, India" },
  { label: "Education", value: "University of Tampa; self-taught as an engineer" },
  { label: "Based in", value: "Tampa Bay, Florida (born in New York)" },
  { label: "Also does", value: "Websites, apps, AI systems and CRM management for businesses in Tampa Bay, Miami and New York" },
];

export const aboutFaqs = [
  {
    q: "Who is Dilan Kochhar?",
    a: SHORT_BIO,
  },
  {
    q: "What is Dilly?",
    a: "Dilly is an iPhone and iPad app that Dilan Kochhar founded in March 2026. It teaches kids how to be smart with AI instead of depending on it: kids learn how AI works by teaching their own companion. Dilan built it on his own.",
  },
  {
    q: "What is the Kochhar Foundation?",
    a: "The Kochhar Foundation is a charity Dilan Kochhar co-founded with his father, Roopak Kochhar, in December 2022, when Dilan was 17. It has raised $22,312, with donations matched 1:1 by Hearst Gives Back, and used it to bring 30 laptops, 30 headsets and computer labs to rural schools around Vellore, Tamil Nadu, reaching more than 1,000 children.",
  },
  {
    q: "Where is Dilan Kochhar based?",
    a: "Tampa Bay, Florida, where he attends the University of Tampa. He was born in New York and works with clients in Tampa Bay, Miami and New York.",
  },
  {
    q: "Can I hire Dilan Kochhar?",
    a: "Yes. He designs and builds websites, apps and AI systems, and manages CRMs for businesses. Websites start at $1,000 as a one-time build, and CRM management starts at $1,500 a month. You can reach him through the contact form at dilankochhar.com.",
  },
];

/** Structured data for Dilan and the two organizations he started. Used site-wide. */
export function personGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Dilan Kochhar",
        url: SITE,
        image: `${SITE}/headshot.jpg`,
        email: `mailto:${EMAIL}`,
        description: SHORT_BIO,
        jobTitle: "Educational entrepreneur and founder of Dilly",
        address: { "@type": "PostalAddress", addressLocality: "Tampa", addressRegion: "FL", addressCountry: "US" },
        birthPlace: { "@type": "Place", name: "New York" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "University of Tampa", url: "https://www.ut.edu" },
        founder: [{ "@id": DILLY_ID }, { "@id": FOUNDATION_ID }],
        sameAs: [LINKEDIN, INSTAGRAM, PRODUCT_HUNT, GITHUB],
        knowsAbout: [
          "Educational technology",
          "AI literacy for kids",
          "Nonprofit fundraising",
          "Web development",
          "App development",
          "AI agents",
          "CRM management",
        ],
      },
      {
        "@type": "Organization",
        "@id": DILLY_ID,
        name: "Dilly",
        url: dilly.url,
        foundingDate: "2026-03",
        email: `mailto:${DILLY_EMAIL}`,
        founder: { "@id": PERSON_ID },
        description: "An iPhone and iPad app that teaches kids how to be smart with AI instead of depending on it.",
        sameAs: [dilly.appStore],
      },
      {
        "@type": "NGO",
        "@id": FOUNDATION_ID,
        name: "The Kochhar Foundation",
        alternateName: "Shining Stars",
        foundingDate: "2022-12",
        founder: [{ "@id": PERSON_ID }, { "@type": "Person", name: "Roopak Kochhar" }],
        description:
          "A charity that has raised $22,312, matched 1:1 by Hearst Gives Back, to bring computers and computer labs to rural schools in Tamil Nadu, India.",
        sameAs: [FOUNDATION_INSTAGRAM],
      },
    ],
  };
}
