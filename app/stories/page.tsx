import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/lib/articles";
import { SITE } from "@/lib/profile";

const TITLE = "Stories by Dilan Kochhar";
const DESCRIPTION = "Stories from Dilan Kochhar on education, the Kochhar Foundation, Dilly, and building software.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/stories" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE}/stories`, siteName: "Dilan Kochhar", type: "website" },
};

export default function StoriesIndex() {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="mx-auto max-w-3xl px-6">
      <header className="flex items-center justify-between py-8">
        <a href="/" className="font-medium tracking-tight">Dilan Kochhar</a>
        <Link href="/about" className="text-sm text-soft hover:text-ink transition-colors">About</Link>
      </header>
      <section className="pt-10 pb-20 sm:pt-16">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Stories</h1>
        <ul className="mt-10 divide-y divide-line border-t border-line">
          {sorted.map((a) => (
            <li key={a.slug} className="py-6">
              <Link href={`/stories/${a.slug}`} className="group block">
                <h2 className="text-lg font-medium text-ink transition-colors group-hover:text-accent">{a.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-soft">{a.description}</p>
                <p className="mt-2 text-sm text-muted">
                  {new Date(a.date + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
