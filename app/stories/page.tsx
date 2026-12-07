import type { Metadata } from "next";
import Link from "next/link";
import StoryByline, { StoryTag } from "@/components/StoryByline";
import StoryCards from "@/components/StoryCards";
import StoryCover from "@/components/StoryCover";
import { sortedArticles } from "@/lib/articles";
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
  const [featured, ...rest] = sortedArticles();
  return (
    <div className="mx-auto max-w-5xl px-6">
      <header className="flex items-center justify-between py-8">
        <a href="/" className="font-medium tracking-tight">Dilan Kochhar</a>
        <nav className="flex items-center gap-6 text-sm text-soft">
          <Link href="/about" className="hover:text-ink transition-colors">About</Link>
          <Link href="/#contact" className="hover:text-ink transition-colors">Contact</Link>
        </nav>
      </header>

      <section className="pt-10 pb-24 sm:pt-16">
        <p className="text-sm font-medium text-accent">Stories</p>
        <h1 className="mt-3 max-w-3xl text-4xl sm:text-6xl font-semibold tracking-tight text-balance">
          What I&apos;ve built, and why.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-soft">
          Stories about the Kochhar Foundation, Dilly, and teaching kids to make the most of technology.
        </p>

        {featured && (
          <Link
            href={`/stories/${featured.slug}`}
            className="group mt-14 grid overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-[0_16px_50px_rgba(10,10,11,0.10)] md:grid-cols-[1.15fr_1fr]"
          >
            <div className="relative aspect-[16/10] overflow-hidden border-b border-line md:aspect-auto md:min-h-[380px] md:border-b-0 md:border-r">
              <StoryCover cover={featured.cover} priority large sizes="(min-width: 768px) 560px, 100vw" />
            </div>
            <div className="flex flex-col p-6 sm:p-10">
              <div className="flex items-center gap-3">
                <StoryTag tag={featured.tag} />
                <span className="text-xs font-medium uppercase tracking-wider text-muted">Latest</span>
              </div>
              <h2 className="mt-5 text-2xl sm:text-3xl font-semibold leading-tight tracking-tight text-ink text-balance transition-colors group-hover:text-accent">
                {featured.title}
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-soft">{featured.description}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                <StoryByline story={featured} size="sm" />
                <span className="text-sm font-medium text-ink">
                  Read story <span aria-hidden className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
                </span>
              </div>
            </div>
          </Link>
        )}

        {rest.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-6 border-b border-line pb-4 text-sm font-medium text-ink">More stories</h2>
            <StoryCards stories={rest} />
          </div>
        )}
      </section>
    </div>
  );
}
