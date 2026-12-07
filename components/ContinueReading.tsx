"use client";

import { useEffect, useState } from "react";

type Saved = { rev: string; y: number; section?: string; t: number };

/**
 * Remembers how far a visitor got on a long page, on this device only (localStorage, no
 * account, nothing sent anywhere). On their next visit it offers to jump back. If the page
 * changed since, it falls back to the same section heading, or tells them it changed.
 */
export default function ContinueReading({ id, revision }: { id: string; revision: string }) {
  const key = `reading:${id}`;
  const [saved, setSaved] = useState<Saved | null>(null);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      const s = raw ? (JSON.parse(raw) as Saved) : null;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (s && s.y > 600 && s.y < max * 0.9 && window.scrollY < 200) setSaved(s);
    } catch {
      /* storage blocked: the feature just stays off */
    }

    let pending = false;
    const save = () => {
      pending = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      try {
        if (y > max * 0.92) {
          localStorage.removeItem(key); // finished
          return;
        }
        if (y < 600) return;
        const headings = Array.from(document.querySelectorAll<HTMLElement>("article h2[id]"));
        const section = headings.filter((h) => h.offsetTop < y + 120).pop()?.id;
        localStorage.setItem(key, JSON.stringify({ rev: revision, y, section, t: Date.now() } satisfies Saved));
      } catch {
        /* ignore */
      }
    };
    const onScroll = () => {
      if (!pending) {
        pending = true;
        setTimeout(save, 400);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [key, revision]);

  if (!saved && !note) return null;

  function resume() {
    if (!saved) return;
    if (saved.rev === revision) {
      window.scrollTo({ top: saved.y, behavior: "smooth" });
      setSaved(null);
      return;
    }
    const el = saved.section ? document.getElementById(saved.section) : null;
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setNote("This page was updated since your last visit, so I took you to the section you were reading.");
    } else {
      setNote("This page was updated since your last visit, so your place couldn't be restored.");
    }
    setSaved(null);
  }

  function startOver() {
    try {
      localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
    setSaved(null);
  }

  return (
    <div role="status" className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-md rounded-2xl border border-line bg-white p-4 shadow-[0_12px_40px_rgba(10,10,11,0.16)] print:hidden">
      {note ? (
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm text-soft">{note}</p>
          <button type="button" onClick={() => setNote(null)} className="text-sm font-medium text-accent">
            OK
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm font-medium text-ink">Pick up where you left off?</p>
          <div className="mt-3 flex gap-3">
            <button type="button" onClick={resume} className="rounded-full bg-ink px-4 py-1.5 text-sm font-medium text-white">
              Resume
            </button>
            <button type="button" onClick={startOver} className="rounded-full border border-line px-4 py-1.5 text-sm text-soft">
              Start over
            </button>
          </div>
        </>
      )}
    </div>
  );
}
