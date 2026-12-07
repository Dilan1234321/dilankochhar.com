"use client";

import { useEffect, useRef, useState } from "react";

const LEVELS = [
  { key: "overview", label: "Overview", hint: "The short version" },
  { key: "professional", label: "Professional", hint: "Context, role and results" },
  { key: "technical", label: "Technical", hint: "Everything, including methods" },
] as const;
type Level = (typeof LEVELS)[number]["key"];
const RANK: Record<Level, number> = { overview: 0, professional: 1, technical: 2 };

/**
 * Lets a reader pick how much detail to see. Sections inside are tagged with the lowest
 * level they belong to (data-level="overview" | "professional" | "technical"), and each level
 * includes the ones below it, so the facts never change, only how many are shown.
 * Without JavaScript everything is shown. The choice is kept in the URL (?view=).
 */
export default function DetailLevels({ children, initial = "technical" }: { children: React.ReactNode; initial?: Level }) {
  const [level, setLevel] = useState<Level>(initial);
  const box = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("view");
    if (v && v in RANK) setLevel(v as Level);
  }, []);

  useEffect(() => {
    box.current?.querySelectorAll<HTMLElement>("[data-level]").forEach((el) => {
      el.hidden = RANK[(el.dataset.level as Level) ?? "overview"] > RANK[level];
    });
  }, [level]);

  function choose(l: Level, focus = false) {
    setLevel(l);
    const url = new URL(window.location.href);
    url.searchParams.set("view", l);
    window.history.replaceState(null, "", url);
    if (focus) tabs.current[RANK[l]]?.focus();
  }

  function onKey(e: React.KeyboardEvent) {
    const i = RANK[level];
    const next = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? 2 : null;
    if (next === null) return;
    e.preventDefault();
    choose(LEVELS[(next + 3) % 3].key, true);
  }

  return (
    <div ref={box}>
      <div className="sticky top-0 z-30 -mx-2 bg-white/90 px-2 py-3 backdrop-blur print:hidden">
        <div role="tablist" aria-label="Level of detail" onKeyDown={onKey} className="inline-flex rounded-full border border-line bg-[#FAFAFA] p-1">
          {LEVELS.map((l, i) => (
            <button
              key={l.key}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              type="button"
              aria-selected={level === l.key}
              tabIndex={level === l.key ? 0 : -1}
              title={l.hint}
              onClick={() => choose(l.key)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${
                level === l.key ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
        <p className="mt-1.5 text-xs text-muted">{LEVELS[RANK[level]].hint}</p>
      </div>
      <div role="tabpanel" aria-label={`${LEVELS[RANK[level]].label} view`}>{children}</div>
    </div>
  );
}
