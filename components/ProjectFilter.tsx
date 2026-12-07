"use client";

import { useEffect, useState } from "react";

type Option = { key: string; label: string; count: number };

/**
 * Capability filter chips for /projects. Items are rendered on the server with
 * data-capabilities; this only hides the ones that don't match, so the full list
 * still shows without JavaScript. Selections live in the URL (?capability=a,b).
 */
export default function ProjectFilter({ options, total }: { options: Option[]; total: number }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [shown, setShown] = useState(total);

  useEffect(() => {
    const read = () => {
      const q = new URLSearchParams(window.location.search).get("capability");
      setSelected(q ? q.split(",").filter((k) => options.some((o) => o.key === k)) : []);
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, [options]);

  useEffect(() => {
    let n = 0;
    document.querySelectorAll<HTMLElement>("[data-capabilities]").forEach((el) => {
      const caps = (el.dataset.capabilities ?? "").split(" ");
      const match = selected.length === 0 || selected.some((s) => caps.includes(s));
      el.hidden = !match;
      if (match) n++;
    });
    setShown(n);
  }, [selected]);

  function update(next: string[]) {
    setSelected(next);
    const url = new URL(window.location.href);
    if (next.length) url.searchParams.set("capability", next.join(","));
    else url.searchParams.delete("capability");
    window.history.replaceState(null, "", url);
  }

  const toggle = (k: string) => update(selected.includes(k) ? selected.filter((x) => x !== k) : [...selected, k]);

  return (
    <div>
      <div role="group" aria-label="Filter by kind of work" className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = selected.includes(o.key);
          return (
            <button
              key={o.key}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(o.key)}
              className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${
                on ? "border-accent bg-accent/10 text-accent" : "border-line text-soft hover:border-accent/50"
              }`}
            >
              {o.label} <span className="text-muted">{o.count}</span>
            </button>
          );
        })}
        {selected.length > 0 && (
          <button type="button" onClick={() => update([])} className="px-2 text-sm text-accent underline underline-offset-4">
            Clear filters
          </button>
        )}
      </div>
      <p aria-live="polite" className="mt-4 text-sm text-muted">
        {selected.length === 0 ? `All ${total} pieces of work` : `${shown} of ${total} match`}
      </p>
      {selected.length > 0 && shown === 0 && (
        <p className="mt-6 rounded-2xl bg-[#FAFAFA] p-5 text-[15px] text-soft">
          Nothing matches every filter you picked.{" "}
          <button type="button" onClick={() => update([])} className="text-accent underline underline-offset-4">
            Clear filters
          </button>{" "}
          to see everything.
        </p>
      )}
    </div>
  );
}
