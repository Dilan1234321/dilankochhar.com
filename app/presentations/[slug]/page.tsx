import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import ReferencedIn from "@/components/ReferencedIn";
import ContactChoice from "@/components/ContactChoice";
import { formatMonth, presentations } from "@/lib/experience";
import { PERSON_ID, SITE } from "@/lib/profile";
import Share from "@/components/Share";

type Props = { params: { slug: string } };
export const dynamicParams = false;

export function generateStaticParams() {
  return presentations.map((p) => ({ slug: p.slug }));
}
const get = (slug: string) => presentations.find((p) => p.slug === slug);

export function generateMetadata({ params }: Props): Metadata {
  const p = get(params.slug);
  if (!p) return {};
  return {
    title: { absolute: `${p.title} | Dilan Kochhar` },
    description: p.summary,
    alternates: { canonical: `/presentations/${p.slug}` },
    ...(p.photo ? { openGraph: { images: [`${SITE}${p.photo.src}`] } } : {}),
  };
}

export default function PresentationPage({ params }: Props) {
  const p = get(params.slug);
  if (!p) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: p.title,
    description: p.summary,
    startDate: p.date,
    organizer: { "@type": "Organization", name: p.host },
    performer: { "@id": PERSON_ID },
    eventStatus: "https://schema.org/EventScheduled",
    url: `${SITE}/presentations/${p.slug}`,
    ...(p.photo ? { image: `${SITE}${p.photo.src}` } : {}),
  };
  const facts = [
    ["When", p.when ?? formatMonth(p.date)],
    ["Host", p.host],
    ["Topic", p.topic],
    ["My role", p.role],
  ];
  return (
    <div className="mx-auto max-w-3xl px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SiteHeader />
      <main className="pt-8 pb-24 sm:pt-14">
        <a href="/presentations" className="text-sm text-soft hover:text-ink">← All presentations</a>
        <p className="mt-6 text-sm font-medium text-accent">{p.kind}</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-balance">{p.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-soft">{p.summary}</p>
        {p.photo && (
          <figure className="mt-8">
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line">
              <Image src={p.photo.src} alt={p.photo.alt} fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover" priority />
            </div>
            <figcaption className="mt-3 text-sm text-muted">{p.photo.alt}</figcaption>
          </figure>
        )}
        {p.materials?.map((m) => (
          <div key={m.href} className="mt-8 grid items-center gap-5 rounded-3xl border border-line bg-[#FAFAFA] p-5 sm:grid-cols-[240px_1fr]">
            {m.image && (
              <a href={m.href} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-xl border border-line bg-white">
                <Image src={m.image} alt="" width={1600} height={1200} sizes="240px" className="h-auto w-full" />
              </a>
            )}
            <div>
              <p className="text-lg font-semibold text-ink">Materials</p>
              <a href={m.href} target="_blank" rel="noreferrer" className="btn-3d btn-white mt-3 inline-flex">
                {m.label}
              </a>
            </div>
          </div>
        ))}
        {p.video && (
          <figure className="mt-8">
            <video
              controls
              playsInline
              preload="none"
              poster={p.video.poster}
              className="mx-auto w-full max-w-md rounded-3xl border border-line bg-black"
            >
              <source src={p.video.src} type="video/mp4" />
              Your browser can&apos;t play this video.
            </video>
            <figcaption className="mt-3 text-center text-sm text-muted">{p.video.caption}</figcaption>
          </figure>
        )}
        {p.gallery && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {p.gallery.map((g) => (
              <figure key={g.src}>
                <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-line">
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width: 640px) 360px, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-sm text-muted">{g.alt}</figcaption>
              </figure>
            ))}
          </div>
        )}
        <dl className="mt-10 divide-y divide-line border-y border-line">
          {facts.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-3 sm:grid-cols-[140px_1fr] sm:gap-6">
              <dt className="text-sm text-muted">{k}</dt>
              <dd className="text-[15px] text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <Share variant="bar" label="Share this presentation" className="mt-14 border-t border-line pt-8" />
        <ReferencedIn id={`presentation:${p.slug}`} className="mt-14" />
        <div className="mt-14">
          <ContactChoice className="btn-3d btn-white" context={{ title: p.title, url: `${SITE}/presentations/${p.slug}`, intent: "speaking" }}>
            Invite me to speak
          </ContactChoice>
        </div>
      </main>
    </div>
  );
}
