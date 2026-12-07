import Link from "next/link";
import type { Article } from "@/lib/articles";
import StoryCover from "@/components/StoryCover";
import { StoryTag, formatStoryDate } from "@/components/StoryByline";
import { readingMinutes } from "@/lib/articles";

/**
 * Clickable story cards, each with a cover image. `row` lays them out as a horizontal,
 * swipeable list; the default is a two-column grid. The row is padded (and pulled back with
 * negative margins) so the hover shadow is not clipped by the scroll container.
 */
export default function StoryCards({ stories, row = false }: { stories: Article[]; row?: boolean }) {
  return (
    <ul
      className={
        row
          ? "-mx-6 -mt-6 -mb-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-6 px-6 pt-6 pb-16 [scrollbar-width:thin]"
          : "grid gap-6 sm:grid-cols-2"
      }
    >
      {stories.map((a) => (
        <li key={a.slug} className={row ? "w-[280px] shrink-0 snap-start sm:w-[320px]" : undefined}>
          <Link
            href={`/stories/${a.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-[0_12px_40px_rgba(10,10,11,0.10)]"
          >
            <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
              <StoryCover cover={a.cover} />
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <StoryTag tag={a.tag} />
                <p className="text-xs text-muted">{readingMinutes(a)} min read</p>
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-ink text-balance transition-colors group-hover:text-accent">
                {a.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-soft">{a.description}</p>
              <p className="mt-auto flex items-center justify-between pt-4 text-sm">
                <span className="text-muted">{formatStoryDate(a.date)}</span>
                <span className="font-medium text-ink">
                Read story <span aria-hidden className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
                </span>
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
