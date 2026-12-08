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
  "Dilan Kochhar is a 20-year-old, self-taught educational entrepreneur. At 17, he and his father co-founded the Kochhar Foundation, which has raised over $22,000, with donations matched 1:1 by Hearst Gives Back, to build six computer labs in rural India that reach 6,000+ students. The work earned his father a 2024 Hearst Gives Back Service Award. In 2026 he founded Dilly, an app that teaches kids how to be smart with AI instead of depending on it.";

/** Timeline of the Kochhar Foundation. Add `photo` (a file in /public and its pixel size) to show a picture. */
/** Hearst's public write-up of the 2024 Hearst Gives Back Service Awards, which honored Roopak (Tony) Kochhar for the foundation's work. */
export const HEARST_AWARD = "https://www.hearst.com/-/meet-the-hearst-gives-back-service-awards-2024-honorees";

/** The Tamil Nadu Foundation's website. */
export const TNF_URL = "https://tnfusa.org";

/** The Tamil Nadu Foundation's August 2023 Eegai newsletter, with the feature "NY brings digital learning to Vellore ABC schools". */
export const TNF_NEWSLETTER = "https://mailchi.mp/tnfusa.org/eegai-aug2023";

export const foundationTimeline: { date: string; text: string; photo?: { src: string; alt: string; width: number; height: number } }[] = [
  {
    date: "December 2022",
    text: "Co-founded the Kochhar Foundation, first called Shining Stars, with his father, Roopak (Tony) Kochhar, as a 17-year-old high school junior.",
  },
  {
    date: "Summer 2023",
    text: "Raised $5,113 in the first campaign and bought 30 laptops and 30 headsets from local sellers in India.",
    photo: { src: "/foundation/buying-laptops-2023.jpg", alt: "At a computer shop in India, buying laptops for rural schools.", width: 574, height: 416 },
  },
  {
    date: "August 2023",
    text: "Delivered them by hand to rural schools around Vellore, Tamil Nadu, including Kunnathur High School. Some had been taking classes on the floor with only textbooks and a chalkboard.",
    photo: { src: "/foundation/kunnathur-students-2023.jpg", alt: "Students at Kunnathur High School in Tamil Nadu, India, in front of a Tamil Nadu Foundation banner for the computer distribution.", width: 680, height: 543 },
  },
  {
    date: "August 2023",
    text: "The Tamil Nadu Foundation featured the project in its Eegai newsletter, calling it a first-of-its-kind effort that set up digital classrooms in three of its ABC schools in Vellore district, each with 10 Chromebooks, headphones and speakers.",
  },
  {
    date: "March 2024",
    text: "Hearst named Roopak (Tony) Kochhar a Community Champion in the 2024 Hearst Gives Back Service Awards, chosen from nearly 500 nominations, for the computer labs he and Dilan built with the Tamil Nadu Foundation. Hearst's CEO announced the honorees to the whole company.",
  },
  {
    date: "May 2024",
    text: "Spoke at the Tamil Nadu Foundation's charity event.",
  },
  {
    date: "July 2024",
    text: "Raised $6,583 in a second campaign, bought 30 more computers, bringing the total to 60, and set up computer labs in the schools.",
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
  { label: "Students reached", value: "6,000+, through six computer labs in rural Tamil Nadu, India" },
  { label: "Recognition", value: "2024 Hearst Gives Back Service Award (Community Champion), for the Kochhar Foundation's work" },
  { label: "Research", value: "Decoding Stress: Predicting Mental States from Wearable Sensor Data Using Machine Learning (University of Tampa, Fall 2026 Undergraduate Research Forum)" },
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
    a: "The Kochhar Foundation is a charity Dilan Kochhar co-founded with his father, Roopak Kochhar, in December 2022, when Dilan was 17. It has raised $22,312, with donations matched 1:1 by Hearst Gives Back, and used it, in partnership with the Tamil Nadu Foundation, to bring 60 computers and six computer labs to rural schools in Tamil Nadu, reaching 6,000+ students. In 2024 Hearst honored the work with a Hearst Gives Back Service Award.",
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
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: SITE,
        name: "Dilan Kochhar",
        alternateName: ["dilankochhar.com", "Dilan Kochhar's website"],
        publisher: { "@id": PERSON_ID },
        about: { "@id": PERSON_ID },
      },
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
        subjectOf: [
          { "@type": "WebPage", url: HEARST_AWARD, name: "Meet the Hearst Gives Back Service Awards 2024 honorees" },
          { "@type": "WebPage", url: TNF_NEWSLETTER, name: "NY brings digital learning to Vellore ABC schools (Tamil Nadu Foundation, Eegai, August 2023)" },
        ],
        knowsAbout: [
          "Educational technology",
          "AI literacy for kids",
          "Nonprofit fundraising",
          "Web development",
          "App development",
          "AI agents",
          "CRM management",
          "Machine learning",
          "Stress detection from wearable sensor data",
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
        founder: [
          { "@id": PERSON_ID },
          {
            "@type": "Person",
            name: "Roopak Kochhar",
            alternateName: "Tony Kochhar",
            award: "2024 Hearst Gives Back Service Award, Community Champion",
          },
        ],
        description:
          "A charity that has raised $22,312, matched 1:1 by Hearst Gives Back, and built six computer labs in rural Tamil Nadu, India, with the Tamil Nadu Foundation, reaching 6,000+ students.",
        sameAs: [FOUNDATION_INSTAGRAM],
        subjectOf: [
          {
            "@type": "WebPage",
            url: HEARST_AWARD,
            name: "Meet the Hearst Gives Back Service Awards 2024 honorees",
            publisher: { "@type": "Organization", name: "Hearst", url: "https://www.hearst.com" },
          },
          {
            "@type": "WebPage",
            url: TNF_NEWSLETTER,
            name: "NY brings digital learning to Vellore ABC schools",
            publisher: { "@type": "Organization", name: "Tamil Nadu Foundation", url: TNF_URL },
          },
        ],
      },
    ],
  };
}
