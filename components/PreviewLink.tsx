"use client";

import { useEffect, useId, useRef, useState } from "react";

export type Preview = { type: string; title: string; summary: string; date?: string };

/**
 * A normal link that shows a small preview card on hover or keyboard focus. On touch screens,
 * where there is no hover, a small "Preview" button next to the link opens the same card.
 * The link always navigates normally, and the card never takes focus.
 */
export default function PreviewLink({
  href,
  preview,
  children,
  className = "",
}: {
  href: string;
  preview: Preview;
  children: React.ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [touch, setTouch] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const wrap = useRef<HTMLSpanElement>(null);
  const id = useId();

  useEffect(() => {
    setTouch(window.matchMedia("(hover: none)").matches);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const show = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), 250);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };

  return (
    <span ref={wrap} className="relative inline" onMouseEnter={touch ? undefined : show} onMouseLeave={touch ? undefined : hide}>
      <a href={href} className={className} onFocus={show} onBlur={hide} aria-describedby={open ? id : undefined}>
        {children}
      </a>
      {touch && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={id}
          className="ml-1 inline-flex h-5 items-center rounded-full border border-line px-1.5 align-middle text-[11px] font-medium text-muted"
        >
          Preview
        </button>
      )}
      {open && (
        <span
          id={id}
          role="tooltip"
          className="absolute left-0 top-full z-40 mt-2 block w-72 max-w-[80vw] rounded-2xl border border-line bg-white p-4 text-left shadow-[0_12px_40px_rgba(10,10,11,0.14)]"
        >
          <span className="block text-xs font-medium text-accent">
            {preview.type}
            {preview.date ? <span className="text-muted"> · {preview.date}</span> : null}
          </span>
          <span className="mt-1 block text-[15px] font-semibold leading-snug text-ink">{preview.title}</span>
          <span className="mt-1.5 block text-sm font-normal leading-relaxed text-soft line-clamp-4">{preview.summary}</span>
        </span>
      )}
    </span>
  );
}
