import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import StoryByline, { StoryTag } from "@/components/StoryByline";
import StoryCards from "@/components/StoryCards";
import StoryCover from "@/components/StoryCover";
import { articles, getArticle, sortedArticles } from "@/lib/articles";
import { PERSON_ID, SITE } from "@/lib/profile";
import SiteHeader from "@/components/SiteHeader";
import ContactChoice from "@/components/ContactChoice";
import ContinueReading from "@/components/ContinueReading";
import ReferencedIn from "@/components/ReferencedIn";
import { EntryLink } from "@/components/EntryList";
import { anchorId, entryByHref, revisionOf, seriesOf } from "@/lib/graph";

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

  const more = sortedArticles().filter((o) => o.slug !== a.slug);
  const inSeries = seriesOf(a.slug);
  const [lede, ...rest] = a.body;

  return (
    <div className="px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader className="mx-auto max-w-5xl" />
      <ContinueReading id={`story:${a.slug}`} revision={revisionOf(a.body.join("\n"))} />

      <article className="pt-8 pb-16 sm:pt-14">
        <div className="mx-auto max-w-3xl">
          <StoryTag tag={a.tag} />
          <h1 className="mt-5 text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-tight text-balance">{a.title}</h1>
          <p className="mt-5 text-lg sm:text-xl leading-relaxed text-soft text-pretty">{a.description}</p>
          <div className="mt-8 border-y border-line py-5">
            <StoryByline story={a} />
          </div>
          {inSeries && (
            <p className="mt-4 text-sm text-muted">
              Part {inSeries.index + 1} of {inSeries.total} in{" "}
              <a href="#series" className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
                {inSeries.series.title}
              </a>
            </p>
          )}
        </div>

        <figure className="mx-auto mt-10 max-w-3xl">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line">
            <StoryCover cover={a.cover} priority large sizes="(min-width: 768px) 768px, 100vw" />
          </div>
          {a.cover.kind === "photo" && (
            <figcaption className="mt-3 text-sm text-muted">{a.cover.alt}</figcaption>
          )}
        </figure>

        <div className="mx-auto mt-12 max-w-2xl">
          {lede && <p className="text-xl sm:text-[22px] leading-relaxed text-ink text-pretty">{inline(lede)}</p>}
          <div className="mt-6 space-y-6 text-[18px] leading-[1.75] text-soft">
            {rest.map((block, i) =>
              block.startsWith("## ") ? (
                <h2 key={i} id={anchorId(block.slice(3))} className="scroll-mt-24 pt-6 text-2xl font-semibold tracking-tight text-ink">
                  {block.slice(3)}
                </h2>
              ) : (
                <p key={i} className="text-pretty">{inline(block)}</p>
              ),
            )}
          </div>

          {inSeries && (
            <nav id="series" aria-label={inSeries.series.title} className="mt-16 scroll-mt-24 rounded-3xl border border-line p-6 sm:p-8">
              <p className="text-xs font-medium uppercase tracking-wider text-accent">Series</p>
              <p className="mt-1 text-xl font-semibold tracking-tight text-ink">{inSeries.series.title}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-soft">{inSeries.series.intro}</p>
              <ol className="mt-5 space-y-2">
                {inSeries.parts.map((p, i) => (
                  <li key={p.id} className="flex gap-3 text-[15px]">
                    <span className="w-5 shrink-0 text-muted">{i + 1}.</span>
                    {i === inSeries.index ? (
                      <span aria-current="page" className="font-medium text-ink">{p.title} <span className="text-muted">(you&apos;re here)</span></span>
                    ) : (
                      <a href={p.href} className="text-soft underline-offset-4 hover:text-accent hover:underline">{p.title}</a>
                    )}
                  </li>
                ))}
              </ol>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {inSeries.prev ? (
                  <a href={inSeries.prev.href} className="rounded-2xl border border-line p-4 hover:border-accent">
                    <span className="text-xs text-muted">← Previous</span>
                    <span className="mt-1 block text-sm font-medium text-ink">{inSeries.prev.title}</span>
                  </a>
                ) : <span />}
                {inSeries.next && (
                  <a href={inSeries.next.href} className="rounded-2xl border border-line p-4 hover:border-accent sm:text-right">
                    <span className="text-xs text-muted">Next →</span>
                    <span className="mt-1 block text-sm font-medium text-ink">{inSeries.next.title}</span>
                  </a>
                )}
              </div>
            </nav>
          )}

          <ReferencedIn id={`story:${a.slug}`} className="mt-16" />

          <aside className="mt-16 rounded-3xl border border-line bg-[#FAFAFA] p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <Image src="/headshot.jpg" alt="Dilan Kochhar" width={128} height={128} className="h-16 w-16 shrink-0 rounded-full object-cover" />
              <div>
                <p className="font-medium text-ink">Written by Dilan Kochhar</p>
                <p className="mt-1 text-[15px] leading-relaxed text-soft">
                  Self-taught educational entrepreneur. Founder of Dilly and co-founder of the Kochhar Foundation.
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/about" className="btn-3d btn-white">
                More about me
              </Link>
              <ContactChoice className="btn-3d btn-white" context={{ title: a.title, url, intent: a.tag === "Dilly" ? "dilly" : "general" }}>
                Get in touch
              </ContactChoice>
            </div>
          </aside>
        </div>
      </article>

      {more.length > 0 && (
        <section className="mx-auto max-w-5xl border-t border-line pt-12 pb-24">
          <div className="mb-6 flex items-center justify-between gap-6">
            <h2 className="text-2xl font-semibold tracking-tight">More stories</h2>
            <Link href="/stories" className="btn-3d btn-white">
              See all
            </Link>
          </div>
          <StoryCards stories={more.slice(0, 2)} />
        </section>
      )}
    </div>
  );
}

/**
 * Turns [text](https://…) into an outside link and [text](/path) into a link to that page
 * on this site, with a hover preview when the page is in the content graph.
 */
function inline(text: string) {
  return text.split(/(\[[^\]]+\]\((?:https?:\/\/|\/)[^)]+\))/g).map((part, i) => {
    const internal = part.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/);
    if (internal) {
      const entry = entryByHref(internal[2]);
      const cls = "text-ink underline decoration-line underline-offset-4 hover:decoration-accent";
      return entry ? (
        <EntryLink key={i} entry={entry} className={cls}>{internal[1]}</EntryLink>
      ) : (
        <a key={i} href={internal[2]} className={cls}>{internal[1]}</a>
      );
    }
    const m = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    return m ? (
      <a key={i} href={m[2]} target="_blank" rel="noreferrer" className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
        {m[1]}
      </a>
    ) : (
      part
    );
  });
}
