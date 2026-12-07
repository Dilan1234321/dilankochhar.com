import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import StoryCover from "@/components/StoryCover";
import { articles, getArticle } from "@/lib/articles";
import { PERSON_ID, SITE } from "@/lib/profile";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const a = getArticle(params.slug);
  if (!a) return {};
  const path = `/stories/${a.slug}`;
  return {
    title: { absolute: `${a.title} | Dilan Kochhar` },
    description: a.description,
    alternates: { canonical: path },
    authors: [{ name: "Dilan Kochhar", url: SITE }],
    openGraph: {
      title: a.title,
      description: a.description,
      url: `${SITE}${path}`,
      siteName: "Dilan Kochhar",
      type: "article",
      publishedTime: a.date,
      authors: ["Dilan Kochhar"],
    },
    twitter: { card: "summary_large_image", title: a.title, description: a.description },
  };
}

export default function ArticlePage({ params }: Props) {
  const a = getArticle(params.slug);
  if (!a) notFound();
  const url = `${SITE}/stories/${a.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    url,
    mainEntityOfPage: url,
    image: a.cover.kind === "photo" ? `${SITE}${a.cover.src}` : `${SITE}/dilly-logo.png`,
    author: { "@id": PERSON_ID, "@type": "Person", name: "Dilan Kochhar", url: SITE },
    publisher: { "@id": PERSON_ID },
  };

  return (
    <div className="mx-auto max-w-2xl px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="flex items-center justify-between py-8">
        <a href="/" className="font-medium tracking-tight">Dilan Kochhar</a>
        <Link href="/stories" className="text-sm text-soft hover:text-ink transition-colors">← Stories</Link>
      </header>
      <article className="pt-10 pb-20 sm:pt-16">
        <p className="text-sm text-muted">
          {new Date(a.date + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}
          {" · "}
          <Link href="/about" className="hover:text-ink">Dilan Kochhar</Link>
        </p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-balance">{a.title}</h1>
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl border border-line">
          <StoryCover cover={a.cover} priority />
        </div>
        <div className="mt-10 space-y-5 text-[17px] leading-relaxed text-soft">
          {a.body.map((block, i) =>
            block.startsWith("## ") ? (
              <h2 key={i} className="pt-6 text-xl font-semibold tracking-tight text-ink">
                {block.slice(3)}
              </h2>
            ) : (
              <p key={i}>{block}</p>
            ),
          )}
        </div>
        <p className="mt-14 border-t border-line pt-6 text-[15px] text-soft">
          <Link href="/about" className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
            More about me
          </Link>{" "}
          or{" "}
          <Link href="/#contact" className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
            get in touch
          </Link>
          .
        </p>
      </article>
    </div>
  );
}
