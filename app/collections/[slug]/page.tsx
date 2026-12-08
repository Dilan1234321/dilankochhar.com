import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import EntryList from "@/components/EntryList";
import { collectionEntries, collections, getCollection } from "@/lib/graph";
import { SITE } from "@/lib/profile";
import Share from "@/components/Share";

type Props = { params: { slug: string } };
export const dynamicParams = false;

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const c = getCollection(params.slug);
  if (!c) return {};
  return {
    title: { absolute: `${c.title} | Dilan Kochhar` },
    description: c.intro,
    alternates: { canonical: `/collections/${c.slug}` },
  };
}

export default function CollectionPage({ params }: Props) {
  const c = getCollection(params.slug);
  if (!c) notFound();
  const items = collectionEntries(c);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: c.title,
    description: c.intro,
    url: `${SITE}/collections/${c.slug}`,
    hasPart: items.map((e) => ({ "@type": "CreativeWork", name: e.title, url: e.href.startsWith("/") ? `${SITE}${e.href}` : e.href })),
  };
  return (
    <div className="mx-auto max-w-3xl px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SiteHeader />
      <main className="pt-8 pb-24 sm:pt-14">
        <a href="/collections" className="text-sm text-soft hover:text-ink">← All collections</a>
        <h1 className="mt-6 text-4xl sm:text-5xl font-semibold tracking-tight">{c.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-soft">{c.intro}</p>
        <div className="mt-10">
          <EntryList entries={items} notes={Object.fromEntries(items.map((e) => [e.id, e.summary]))} />
        </div>
        <Share variant="bar" label="Share this collection" className="mt-16 border-t border-line pt-8" />
      </main>
    </div>
  );
}
