import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import ReferencedIn from "@/components/ReferencedIn";
import ContactChoice from "@/components/ContactChoice";
import { linksFor } from "@/components/ExternalLinks";
import LinkLogo from "@/components/LinkLogo";
import { CAPABILITIES, experiences, formatRange } from "@/lib/experience";
import { imageFor } from "@/lib/graph";
import Image from "next/image";
import { PERSON_ID, SITE } from "@/lib/profile";
import Share from "@/components/Share";

type Props = { params: { slug: string } };
export const dynamicParams = false;

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }));
}

const get = (slug: string) => experiences.find((e) => e.slug === slug);

export function generateMetadata({ params }: Props): Metadata {
  const e = get(params.slug);
  if (!e) return {};
  return {
    title: { absolute: `${e.title}, ${e.org} | Dilan Kochhar` },
    description: `${e.summary} ${e.contributions[0]}`,
    alternates: { canonical: `/experience/${e.slug}` },
  };
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-12">
      <h2 className="border-b border-line pb-4 mb-5 text-xl font-semibold tracking-tight">{title}</h2>
      <ul className="space-y-3 text-[16px] leading-relaxed text-soft">
        {items.map((t) => (
          <li key={t} className="relative pl-5">
            <span aria-hidden className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rounded-full bg-accent" />
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ExperiencePage({ params }: Props) {
  const e = get(params.slug);
  if (!e) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "OrganizationRole",
    roleName: e.title,
    startDate: e.start,
    ...(e.end ? { endDate: e.end } : {}),
    member: { "@id": PERSON_ID },
    memberOf: { "@type": "Organization", name: e.org, ...(e.url ? { url: e.url } : {}) },
    url: `${SITE}/experience/${e.slug}`,
  };
  return (
    <div className="mx-auto max-w-3xl px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SiteHeader />
      <main className="pt-8 pb-24 sm:pt-14">
        <a href="/experience" className="text-sm text-soft hover:text-ink">← All experience</a>
        <p className="mt-6 text-sm text-muted">
          {formatRange(e.start, e.end)} · {e.location}
        </p>
        <div className="mt-3 flex items-center gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-line bg-white p-1.5">
            <LinkLogo logo={e.logo} label={e.org} size={40} />
          </span>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-balance">{e.org}</h1>
        </div>
        <p className="mt-2 text-xl text-ink">{e.title}</p>
        {e.titles && (
          <ul className="mt-3 space-y-1 text-sm text-muted">
            {e.titles.map((t) => <li key={t}>{t}</li>)}
          </ul>
        )}
        {e.url && (
          <a href={e.url} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-ink hover:text-accent">
            {e.url.replace(/^https?:\/\/(www\.)?/, "")} ↗
          </a>
        )}
        <p className="mt-6 text-lg leading-relaxed text-soft">{e.summary}</p>
        {imageFor(`experience:${e.slug}`) && (
          <figure className="mt-8">
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line">
              <Image src={imageFor(`experience:${e.slug}`)!.src} alt={imageFor(`experience:${e.slug}`)!.alt} fill priority sizes="(min-width: 768px) 720px, 100vw" className="object-cover object-top" />
            </div>
            <figcaption className="mt-3 text-sm text-muted">{imageFor(`experience:${e.slug}`)!.alt}</figcaption>
          </figure>
        )}
        <ul className="mt-5 flex flex-wrap gap-2">
          {e.capabilities.map((c) => (
            <li key={c}>
              <a href={`/projects?capability=${c}`} className="inline-flex rounded-full bg-[#F4F4F5] px-3 py-1 text-xs font-medium text-soft hover:text-accent">
                {CAPABILITIES.find((x) => x.key === c)?.label}
              </a>
            </li>
          ))}
        </ul>

        <List title="What I did" items={e.contributions} />
        {e.teamOutcomes && <List title="What the team achieved" items={e.teamOutcomes} />}
        {e.learningOutcomes && <List title="What I learned" items={e.learningOutcomes} />}

        {linksFor(`experience:${e.slug}`).length > 0 && (
          <section className="mt-12">
            <h2 className="border-b border-line pb-4 mb-5 text-xl font-semibold tracking-tight">Elsewhere</h2>
            <ul className="space-y-2 text-[15px]">
              {linksFor(`experience:${e.slug}`).map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
                    <LinkLogo logo={l.logo} label={l.label} />
                    {l.label}
                  </a>{" "}
                  <span className="text-muted">· {l.about}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <Share variant="bar" label="Share this role" className="mt-14 border-t border-line pt-8" />
        <ReferencedIn id={`experience:${e.slug}`} className="mt-14" />

        <div className="mt-14 rounded-3xl border border-line bg-[#FAFAFA] p-6 sm:p-8">
          <p className="font-medium text-ink">Want to talk about this role?</p>
          <div className="mt-4">
            <ContactChoice
              className="btn-3d btn-white"
              context={{ title: `${e.title}, ${e.org}`, url: `${SITE}/experience/${e.slug}`, intent: "employment" }}
            >
              Ask about this experience
            </ContactChoice>
          </div>
        </div>
      </main>
    </div>
  );
}
