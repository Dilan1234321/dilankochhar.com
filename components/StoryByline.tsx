import Image from "next/image";
import Link from "next/link";
import { readingMinutes, type Article } from "@/lib/articles";

export function formatStoryDate(iso: string) {
  return new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/** Author photo and name, with the date and reading time. */
export default function StoryByline({ story, size = "md" }: { story: Article; size?: "sm" | "md" }) {
  const photo = size === "sm" ? "h-8 w-8" : "h-11 w-11";
  return (
    <div className="flex items-center gap-3">
      <Image src="/headshot.jpg" alt="" width={88} height={88} className={`${photo} shrink-0 rounded-full object-cover`} />
      <div className="leading-tight">
        <Link href="/about" className={`${size === "sm" ? "text-sm" : "text-[15px]"} font-medium text-ink hover:text-accent transition-colors`}>
          Dilan Kochhar
        </Link>
        <p className={`${size === "sm" ? "text-xs" : "text-sm"} mt-0.5 text-muted`}>
          <time dateTime={story.date}>{formatStoryDate(story.date)}</time> · {readingMinutes(story)} min read
        </p>
      </div>
    </div>
  );
}

/** A small pill naming what the story is about. */
export function StoryTag({ tag }: { tag: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-[#F4F4F5] px-3 py-1 text-xs font-medium tracking-wide text-soft">
      {tag}
    </span>
  );
}
