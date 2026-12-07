import Link from "next/link";
import type { Article } from "@/lib/articles";
import StoryCover from "@/components/StoryCover";

function formatDate(iso: string) {
  return new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/**
 * Clickable story cards, each with a cover image. `row` lays them out as a horizontal,
 * swipeable list; the default is a two-column grid.
 */
export default function StoryCards({ stories, row = false }: { stories: Article[]; row?: boolean }) {
  return (
    <ul
      className={
        row
          ? "-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-6 px-6 pb-4 [scrollbar-width:thin]"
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
              <p className="text-xs text-muted">{formatDate(a.date)}</p>
              <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-ink text-balance transition-colors group-hover:text-accent">
                {a.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-soft">{a.description}</p>
              <p className="mt-auto pt-4 text-sm font-medium text-ink">
                Read story <span aria-hidden className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
