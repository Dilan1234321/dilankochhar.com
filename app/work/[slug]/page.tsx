import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BOOKING_URL } from "@/lib/content";
import { caseStudies, getCaseStudy } from "@/lib/caseStudies";
import { SKILLS } from "@/lib/skills";
import SiteHeader from "@/components/SiteHeader";
import ContactChoice from "@/components/ContactChoice";
import ContinueReading from "@/components/ContinueReading";
import DetailLevels from "@/components/DetailLevels";
import ReferencedIn from "@/components/ReferencedIn";
import SkillUses from "@/components/SkillUses";
import { anchorId, imageFor, revisionOf } from "@/lib/graph";
import Image from "next/image";
import Share from "@/components/Share";

const SITE = "https://www.dilankochhar.com";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const c = getCaseStudy(params.slug);
  if (!c) return {};
  const title = `How I built ${c.name}`;
  const path = `/work/${c.slug}`;
  return {
    title,
    description: plain(c.summary),
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Dilan Kochhar`,
      description: plain(c.summary),
      url: `${SITE}${path}`,
      siteName: "Dilan Kochhar",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Dilan Kochhar`,
      description: plain(c.summary),
    },
  };
}

/** Removes the **bold** and ==highlight== markers, for meta tags and JSON-LD. */
function plain(text: string) {
  return text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/==(.+?)==/g, "$1");
}

/** Renders **bold** as dark ink and ==highlight== in the accent color with a soft wash. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*.+?\*\*|==.+?==)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-ink">
              {p.slice(2, -2)}
            </strong>
          );
        }
        if (p.startsWith("==") && p.endsWith("==")) {
          return (
            <mark key={i} className="rounded-md bg-accent/10 px-1 py-0.5 font-medium text-accent">
              {p.slice(2, -2)}
            </mark>
          );
        }
        return p;
      })}
    </>
  );
}

function Section({
  title,
  level,
  children,
}: {
  title: string;
  level: "overview" | "professional" | "technical";
  children: React.ReactNode;
}) {
  return (
    <section data-level={level} className="mt-14">
      <h2 id={anchorId(title)} className="scroll-mt-24 border-b border-line pb-4 mb-5 text-xl font-semibold tracking-tight text-ink">{title}</h2>
      {children}
    </section>
  );
}

export default function CaseStudyPage({ params }: Props) {
  const c = getCaseStudy(params.slug);
  if (!c) notFound();

  const i = caseStudies.findIndex((x) => x.slug === c.slug);
  const prev = caseStudies[(i - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(i + 1) % caseStudies.length];

  const host = c.url?.replace(/^https?:\/\/(www\.)?/, "");
  const pageUrl = `${SITE}/work/${c.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: c.name,
    headline: `How I built ${c.name}`,
    description: plain(c.summary),
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    genre: c.kind,
    dateCreated: c.year,
    inLanguage: "en",
    keywords: c.stack.map((k) => SKILLS[k].label).join(", "),
    author: { "@type": "Person", name: "Dilan Kochhar", url: SITE },
    creator: { "@type": "Person", name: "Dilan Kochhar", url: SITE },
    ...(c.url ? { sameAs: c.url } : {}),
  };

  return (
    <div className="mx-auto max-w-3xl px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <SiteHeader />
      <ContinueReading id={`project:${c.slug}`} revision={revisionOf(JSON.stringify([c.summary, c.challenge, c.built, c.outcome]))} />

      <article className="pt-10 pb-20 sm:pt-16">
        <p className="text-sm text-muted">
          {c.kind} · {c.year}
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-balance">{c.name}</h1>
        {c.url && (
          <a
            href={c.url}
            target="_blank"
            rel="noreferrer"
            className="group mt-4 inline-block text-sm text-ink hover:text-accent transition-colors"
          >
            {host}{" "}
            <span aria-hidden className="inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        )}
        <p className="mt-6 text-lg leading-relaxed text-soft text-balance"><Rich text={c.summary} /></p>
        {imageFor(`project:${c.slug}`) && (
          <figure className="mt-10">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-line shadow-[0_12px_40px_rgba(10,10,11,0.08)]">
              <Image src={imageFor(`project:${c.slug}`)!.src} alt={imageFor(`project:${c.slug}`)!.alt} fill priority sizes="(min-width: 768px) 720px, 100vw" className="object-cover object-top" />
            </div>
            <figcaption className="mt-3 text-sm text-muted">{c.url ? "The live site." : imageFor(`project:${c.slug}`)!.alt}</figcaption>
          </figure>
        )}

        <DetailLevels initial="professional">
        <Section title="The challenge" level="professional">
          <div className="space-y-4 text-[15px] leading-relaxed text-soft">
            {c.challenge.map((p) => (
              <p key={p}><Rich text={p} /></p>
            ))}
          </div>
        </Section>

        <Section title="What I built" level="professional">
          <ul className="space-y-3 text-[15px] leading-relaxed text-soft">
            {c.built.map((b) => (
              <li key={b} className="relative pl-5">
                <span aria-hidden className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full bg-accent" />
                <Rich text={b} />
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Skills, and how I used them" level="technical">
          <SkillUses id={`project:${c.slug}`} skills={c.stack} />
        </Section>

        {c.outcome && c.outcome.length > 0 && (
          <Section title="Outcome" level="overview">
            <div className="space-y-4 text-[15px] leading-relaxed text-soft">
              {c.outcome.map((p) => (
                <p key={p}><Rich text={p} /></p>
              ))}
            </div>
          </Section>
        )}

        </DetailLevels>

        <Share variant="bar" label="Share this project" className="mt-16 border-t border-line pt-8" />
        <ReferencedIn id={`project:${c.slug}`} className="mt-16" />

        <section className="mt-16 rounded-3xl border border-line p-6 sm:p-10 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-balance">Want something like this?</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-soft max-w-lg mx-auto">
            I design and build every site myself, start to finish. Tell me what you need and I will tell you how I would build it.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {BOOKING_URL ? (
              <>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-3d btn-navy">
                  Book a call
                </a>
                <ContactChoice className="btn-3d btn-white" context={{ title: c.name, url: pageUrl, intent: "client" }}>
                  Ask about a similar project
                </ContactChoice>
              </>
            ) : (
              <ContactChoice className="btn-3d btn-navy" context={{ title: c.name, url: pageUrl, intent: "client" }}>
                Ask about a similar project
              </ContactChoice>
            )}
          </div>
        </section>

        <nav aria-label="More projects" className="mt-12 grid gap-4 sm:grid-cols-2">
          <Link
            href={`/work/${prev.slug}`}
            className="group rounded-2xl border border-line p-5 transition-colors hover:border-accent"
          >
            <span className="text-sm text-muted">← Previous</span>
            <span className="mt-2 block font-medium text-ink transition-colors group-hover:text-accent">{prev.name}</span>
            <span className="mt-1 block text-sm text-soft">{prev.kind}</span>
          </Link>
          <Link
            href={`/work/${next.slug}`}
            className="group rounded-2xl border border-line p-5 transition-colors hover:border-accent sm:text-right"
          >
            <span className="text-sm text-muted">Next →</span>
            <span className="mt-2 block font-medium text-ink transition-colors group-hover:text-accent">{next.name}</span>
            <span className="mt-1 block text-sm text-soft">{next.kind}</span>
          </Link>
        </nav>

        <p className="mt-10 text-center">
          <a href="/projects" className="text-sm text-soft hover:text-ink transition-colors">
            ← All projects
          </a>
        </p>
      </article>
    </div>
  );
}
