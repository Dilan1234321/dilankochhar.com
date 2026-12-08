import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DillyLogo from "@/components/DillyLogo";
import EmailLink from "@/components/EmailLink";
import StoryCards from "@/components/StoryCards";
import { BOOKING_URL, DILLY_EMAIL, dilly } from "@/lib/content";
import {
  FOUNDATION_INSTAGRAM,
  HEARST_AWARD,
  TNF_NEWSLETTER,
  PERSON_ID,
  SHORT_BIO,
  SITE,
  aboutFaqs,
  foundationTimeline,
  quickFacts,
} from "@/lib/profile";
import { articles, sortedArticles } from "@/lib/articles";
import SiteHeader from "@/components/SiteHeader";
import { STRESS_RESEARCH } from "@/lib/research";
import ContactChoice from "@/components/ContactChoice";
import ExternalLinks from "@/components/ExternalLinks";
import CandidPhoto from "@/components/CandidPhoto";

const TITLE = "About Dilan Kochhar, educational entrepreneur";
const DESCRIPTION =
  "Dilan Kochhar is a 20-year-old, self-taught educational entrepreneur. He co-founded the Kochhar Foundation, which built three computer labs reaching 5,000 kids in rural India, and founded Dilly, an app that teaches kids to be smart with AI.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE}/about`, siteName: "Dilan Kochhar", type: "profile" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

function Section({ title, big, children }: { title: React.ReactNode; big?: boolean; children: React.ReactNode }) {
  return (
    <section className={big ? "mt-20" : "mt-14"}>
      <h2
        className={
          big
            ? "border-b border-line pb-5 mb-6 text-3xl sm:text-4xl font-semibold tracking-tight text-ink"
            : "border-b border-line pb-4 mb-5 text-sm font-medium text-ink"
        }
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE}/about#page`,
        url: `${SITE}/about`,
        name: TITLE,
        description: DESCRIPTION,
        mainEntity: { "@id": PERSON_ID },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE}/about#faq`,
        url: `${SITE}/about`,
        mainEntity: aboutFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <SiteHeader />

      <article className="pt-10 pb-20 sm:pt-16">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
          <Image
            src="/headshot.jpg"
            alt="Dilan Kochhar"
            width={160}
            height={160}
            priority
            className="h-28 w-28 shrink-0 rounded-full object-cover sm:h-36 sm:w-36"
          />
          <div>
            <p className="text-sm text-muted">About</p>
            <h1 className="mt-2 text-4xl sm:text-5xl font-semibold tracking-tight text-balance">Dilan Kochhar</h1>
            <p className="mt-3 text-lg text-soft">
              Educational entrepreneur. Founder of <DillyLogo />. Co-founder of the Kochhar Foundation.
            </p>
          </div>
        </div>

        <p className="mt-10 text-lg leading-relaxed text-ink">{SHORT_BIO}</p>

        <Section title="The Kochhar Foundation" big>
          <p className="text-[15px] leading-relaxed text-soft">
            When I was 17, my dad and I started a charity with one goal: put computers in front of kids who had never
            used one. We raised the money, flew to India, bought the laptops ourselves, and carried them into rural
            schools around Vellore, Tamil Nadu. Some of those kids had been learning on the floor with a chalkboard and
            a textbook. Within minutes they were drawing in Paint and navigating the computers like they had owned them
            for a year.
          </p>
          <ol className="mt-8 space-y-5 border-l border-line pl-6">
            {foundationTimeline.map((t) => (
              <li key={t.date + t.text} className="relative">
                <span aria-hidden className="absolute -left-[29px] top-[0.45em] h-2 w-2 rounded-full bg-accent" />
                <p className="text-sm font-medium text-ink">{t.date}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-soft">{t.text}</p>
                {t.photo && (
                  <Image
                    src={t.photo.src}
                    alt={t.photo.alt}
                    width={t.photo.width}
                    height={t.photo.height}
                    sizes="(min-width: 640px) 448px, 100vw"
                    className="mt-3 h-auto w-full max-w-md rounded-2xl border border-line"
                  />
                )}
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted">
            Read{" "}
            <a href={HEARST_AWARD} target="_blank" rel="noreferrer" className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
              Hearst&apos;s write-up of the award
            </a>
            , the{" "}
            <a href={TNF_NEWSLETTER} target="_blank" rel="noreferrer" className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
              Tamil Nadu Foundation&apos;s feature
            </a>
            , or follow the foundation on{" "}
            <a href={FOUNDATION_INSTAGRAM} target="_blank" rel="noreferrer" className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
              Instagram
            </a>
            .
          </p>
        </Section>

        <Section title={<DillyLogo className="h-[1.3em] align-[-0.25em]" />} big>
          <p className="text-[15px] leading-relaxed text-soft">
            The foundation taught me that access to technology is only half the job. The other half is teaching kids
            how to use it well. AI is now the technology every kid has access to, and most of them are learning to
            depend on it instead of understand it. So in March 2026 I founded{" "}
            <DillyLogo />, an iPhone and iPad app that teaches kids how to be smart with AI instead of depending on it. Kids learn
            how AI works by teaching their own companion. I designed and built it myself.
          </p>
          <p className="mt-4">
            <a href={dilly.appStore} target="_blank" rel="noreferrer" className="btn-3d btn-white">
              Get Dilly on the App Store
            </a>
          </p>
          <p className="mt-4 text-sm text-muted">
            Press, schools and partnerships for Dilly:{" "}
            <EmailLink email={DILLY_EMAIL} className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
              {DILLY_EMAIL}
            </EmailLink>
          </p>
        </Section>

        <Section title="Research">
          <p className="text-[15px] leading-relaxed text-soft">
            In Fall 2026, Cian McLaughlin and I did undergraduate machine learning research at the University of Tampa,
            advised by Dr. Binod Rimal: &ldquo;Decoding Stress: Predicting Mental States from Wearable Sensor Data Using
            Machine Learning.&rdquo; Using Empatica E4 wristband data from 18 people, we trained Logistic Regression,
            Random Forest and XGBoost models and tested each one on a person it had never seen. We presented the poster
            at UTampa&apos;s Fall 2026 Undergraduate Research Forum.
          </p>
          <p className="mt-4">
            <Link href={STRESS_RESEARCH.path} className="btn-3d btn-white">
              Read the research
            </Link>
          </p>
        </Section>

        <Section title="Building for businesses">
          <p className="text-[15px] leading-relaxed text-soft">
            I&apos;m self-taught as an engineer, and I design and code everything I ship. I build websites, apps and
            AI systems, and manage CRMs, for businesses in Tampa Bay, Miami and New York.{" "}
            <Link href="/#software" className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
              See my work
            </Link>
            .
          </p>
        </Section>

        <Section title="Quick facts">
          <dl className="divide-y divide-line">
            {quickFacts.map((f) => (
              <div key={f.label} className="grid gap-1 py-3 sm:grid-cols-[180px_1fr] sm:gap-6">
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="text-[15px] text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {articles.length > 0 && (
          <Section title="Stories">
            <StoryCards stories={sortedArticles()} />
          </Section>
        )}

        <Section title="FAQ">
          <div className="space-y-6">
            {aboutFaqs.map((f) => (
              <div key={f.q}>
                <h3 className="text-[15px] font-medium text-ink">{f.q}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-soft">{f.a}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Outside of work">
          <CandidPhoto />
        </Section>

        <Section title="Explore my work">
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              ["Projects", "/projects", "Everything I've built, filterable by kind of work"],
              ["Skills", "/skills", "Every tool and capability, linked to where I used it"],
              ["Experience", "/experience", "Each role and what I did in it"],
              ["Presentations", "/presentations", "Research posters, talks and workshops"],
              ["Collections", "/collections", "Work grouped by theme"],
              ["Résumé", "/resume", "The one-page version, printable"],
            ].map(([label, href, note]) => (
              <li key={href}>
                <Link href={href} className="block h-full rounded-2xl border border-line p-4 transition-colors hover:border-accent">
                  <span className="font-medium text-ink">{label}</span>
                  <span className="mt-0.5 block text-sm text-soft">{note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Elsewhere">
          <ExternalLinks />
        </Section>

        <section className="mt-16 rounded-3xl border border-line p-6 sm:p-10 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-balance">Want to work together?</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-soft max-w-lg mx-auto">
            Whether it&apos;s a project, a partnership or a press question, I read every message myself.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {BOOKING_URL && (
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-3d btn-navy">
                Book a call
              </a>
            )}
            <ContactChoice className="btn-3d btn-white">Get in touch</ContactChoice>
          </div>
        </section>
      </article>
    </div>
  );
}
