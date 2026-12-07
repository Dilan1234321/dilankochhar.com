import EntryList from "@/components/EntryList";
import { mentionsOf, relatedTo } from "@/lib/graph";

/**
 * Backlinks for a piece of content: where it's mentioned in published writing, and what is
 * explicitly connected to it. Both lists are generated from the content graph.
 */
export default function ReferencedIn({ id, className = "" }: { id: string; className?: string }) {
  const mentions = mentionsOf(id);
  const related = relatedTo(id);
  if (!mentions.length && !related.length) return null;
  return (
    <div className={`space-y-10 ${className}`}>
      {mentions.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold tracking-tight text-ink">Referenced in</h2>
          <EntryList entries={mentions} />
        </section>
      )}
      {related.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold tracking-tight text-ink">Connected work</h2>
          <EntryList entries={related} />
        </section>
      )}
    </div>
  );
}
