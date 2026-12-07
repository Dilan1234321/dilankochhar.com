import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import { collectionEntries, collections } from "@/lib/graph";

export const metadata: Metadata = {
  title: { absolute: "Collections | Dilan Kochhar" },
  description: "Dilan Kochhar's work grouped by theme: machine learning, education, leadership and building for businesses.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsIndex() {
  return (
    <div className="mx-auto max-w-3xl px-6">
      <SiteHeader />
      <main className="pt-8 pb-24 sm:pt-14">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Collections</h1>
        <p className="mt-4 text-lg leading-relaxed text-soft">My work grouped by theme. Each piece lives in one place; collections just point to it.</p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {collections.map((c) => (
            <li key={c.slug}>
              <a href={`/collections/${c.slug}`} className="block h-full rounded-3xl border border-line p-6 transition-colors hover:border-accent">
                <span className="text-xl font-semibold text-ink">{c.title}</span>
                <span className="mt-2 block text-[15px] leading-relaxed text-soft">{c.intro}</span>
                <span className="mt-3 block text-sm text-muted">{collectionEntries(c).length} pieces</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
