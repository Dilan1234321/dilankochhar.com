import type { Metadata } from "next";
import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import { formatMonth, presentations } from "@/lib/experience";

export const metadata: Metadata = {
  title: { absolute: "Presentations and workshops | Dilan Kochhar" },
  description: "Research posters, talks and workshops by Dilan Kochhar, from the University of Tampa's Undergraduate Research Forum to weekly math workshops.",
  alternates: { canonical: "/presentations" },
};

export default function PresentationsIndex() {
  const sorted = [...presentations].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="mx-auto max-w-3xl px-6">
      <SiteHeader />
      <main className="pt-8 pb-24 sm:pt-14">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Presentations and workshops</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-soft">Research I&apos;ve presented, talks I&apos;ve given and workshops I teach.</p>
        <ul className="mt-12 space-y-5">
          {sorted.map((p) => (
            <li key={p.slug}>
              <a href={`/presentations/${p.slug}`} className="group grid overflow-hidden rounded-3xl border border-line transition-colors hover:border-accent sm:grid-cols-[220px_1fr]">
                {p.photo ? (
                  <span className="relative block aspect-[16/9] sm:aspect-auto">
                    <Image src={p.photo.src} alt="" fill sizes="(min-width: 640px) 220px, 100vw" className="object-cover" />
                  </span>
                ) : (
                  <span className="hidden items-center justify-center bg-[#F4F4F5] text-sm font-medium text-muted sm:flex">{p.kind}</span>
                )}
                <span className="block p-5 sm:p-6">
                  <span className="block text-xs font-medium text-accent">
                    {p.kind} <span className="text-muted">· {p.when ?? formatMonth(p.date)}</span>
                  </span>
                  <span className="mt-1 block text-lg font-semibold leading-snug text-ink group-hover:text-accent">{p.title}</span>
                  <span className="mt-1 block text-sm text-muted">{p.host}</span>
                  <span className="mt-2 block text-[15px] leading-relaxed text-soft">{p.summary}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
