import PreviewLink from "@/components/PreviewLink";
import Thumb from "@/components/Thumb";
import { TYPE_LABEL, type Entry } from "@/lib/graph";

/** A link to any piece of content, with a hover preview. */
export function EntryLink({ entry, className = "", children }: { entry: Entry; className?: string; children?: React.ReactNode }) {
  return (
    <PreviewLink
      href={entry.href}
      className={className}
      preview={{ type: TYPE_LABEL[entry.type], title: entry.title, summary: entry.summary, date: entry.dateLabel }}
    >
      {children ?? entry.title}
    </PreviewLink>
  );
}

/** A list of content rows: type, title, short label and an optional note under it. */
export default function EntryList({ entries, notes }: { entries: Entry[]; notes?: Record<string, string | undefined> }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {entries.map((e) => (
        <li key={e.id} className={`grid gap-4 py-4 ${e.image ? "grid-cols-[96px_1fr] sm:grid-cols-[144px_1fr] sm:gap-5" : ""}`}>
          {e.image && (
            <a href={e.href} tabIndex={-1} aria-hidden="true">
              <Thumb image={e.image} sizes="144px" />
            </a>
          )}
          <div>
          <p className="text-xs font-medium text-muted">
            <span className="text-accent">{TYPE_LABEL[e.type]}</span> · {e.dateLabel}
          </p>
          <p className="mt-1">
            <EntryLink entry={e} className="text-[16px] font-medium text-ink underline-offset-4 hover:text-accent hover:underline" />
          </p>
          <p className="mt-0.5 text-sm text-muted">{e.kind}</p>
          {notes?.[e.id] && <p className="mt-2 text-[15px] leading-relaxed text-soft">{notes[e.id]}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
