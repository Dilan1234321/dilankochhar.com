"use client";

import { track } from "@vercel/analytics";
import { useEffect, useId, useRef, useState } from "react";
import { siFacebook, siWhatsapp, siX } from "simple-icons";

type Target = { key: string; label: string; href: (url: string, title: string) => string; icon: React.ReactNode };

const Brand = ({ path, color }: { path: string; color: string }) => (
  <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden="true" fill={color} className="shrink-0">
    <path d={path} />
  </svg>
);

const LinkedIn = () => (
  <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden="true" className="shrink-0">
    <rect width="24" height="24" rx="4" fill="#0A66C2" />
    <path fill="#fff" d="M6.5 9.5h2.6V18H6.5zM7.8 5.6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM10.7 9.5h2.5v1.2c.4-.7 1.3-1.4 2.6-1.4 2.7 0 3.2 1.8 3.2 4.1V18h-2.6v-4.1c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.2V18h-2.7z" />
  </svg>
);

const Mail = () => (
  <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden="true" fill="none" stroke="#52525B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

const ShareIcon = ({ size = 16 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M12 3v12M7 8l5-5 5 5" />
    <path d="M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
  </svg>
);

const enc = encodeURIComponent;
const TARGETS: Target[] = [
  { key: "linkedin", label: "LinkedIn", href: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${enc(u)}`, icon: <LinkedIn /> },
  { key: "x", label: "X", href: (u, t) => `https://x.com/intent/post?url=${enc(u)}&text=${enc(t)}`, icon: <Brand path={siX.path} color="#0A0A0B" /> },
  { key: "facebook", label: "Facebook", href: (u) => `https://www.facebook.com/sharer/sharer.php?u=${enc(u)}`, icon: <Brand path={siFacebook.path} color={`#${siFacebook.hex}`} /> },
  { key: "whatsapp", label: "WhatsApp", href: (u, t) => `https://wa.me/?text=${enc(`${t} ${u}`)}`, icon: <Brand path={siWhatsapp.path} color={`#${siWhatsapp.hex}`} /> },
  { key: "email", label: "Email", href: (u, t) => `mailto:?subject=${enc(t)}&body=${enc(`${t}\n${u}`)}`, icon: <Mail /> },
];

/** The page's clean address: no tracking or view parameters, no hash. */
function pageUrl(path?: string) {
  const u = new URL(path ?? window.location.pathname, window.location.origin);
  return `${u.origin}${u.pathname}`;
}
function pageTitle(title?: string) {
  return title ?? document.title.replace(/\s*\|\s*Dilan Kochhar$/, "") + " | Dilan Kochhar";
}

function useCopy() {
  const [copied, setCopied] = useState(false);
  async function copy(url: string) {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const t = document.createElement("textarea");
      t.value = url;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  return { copied, copy };
}

function Targets({ url, title, onPick }: { url: string; title: string; onPick: (k: string) => void }) {
  return (
    <>
      {TARGETS.map((t) => (
        <a
          key={t.key}
          href={t.href(url, title)}
          target={t.key === "email" ? undefined : "_blank"}
          rel="noopener noreferrer"
          onClick={() => onPick(t.key)}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-[13px] text-ink transition-colors hover:border-accent hover:text-accent"
        >
          {t.icon}
          {t.label}
        </a>
      ))}
    </>
  );
}

/**
 * Share controls. `variant="button"` is the compact header button: on phones it opens the
 * system share sheet, elsewhere a small menu. `variant="bar"` is an inline row for the end of
 * a page. Without `path`/`title` it shares the current page.
 */
export default function Share({
  variant = "button",
  path,
  title,
  label = "Share this page",
  className = "",
}: {
  variant?: "button" | "bar";
  path?: string;
  title?: string;
  label?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({ url: "", title: "" });
  const { copied, copy } = useCopy();
  const wrap = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    setData({ url: pageUrl(path), title: pageTitle(title) });
  }, [path, title]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => wrap.current && !wrap.current.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const picked = (method: string) => track("share", { method, path: new URL(data.url || window.location.href).pathname });

  async function onCopy() {
    await copy(data.url);
    picked("copy");
  }

  async function onButton() {
    const touch = window.matchMedia("(hover: none)").matches;
    if (touch && navigator.share) {
      try {
        await navigator.share({ title: data.title, url: data.url });
        picked("native");
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
      }
    }
    setOpen((o) => !o);
  }

  const copyButton = (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-[13px] text-ink transition-colors hover:border-accent hover:text-accent"
    >
      <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden="true" fill="none" stroke="#52525B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
        <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1" />
        <path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" />
      </svg>
      {copied ? "Link copied" : "Copy link"}
    </button>
  );

  if (variant === "bar") {
    return (
      <section aria-label={label} className={`print:hidden ${className}`}>
        <p className="text-sm font-medium text-ink">{label}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {copyButton}
          <Targets url={data.url} title={data.title} onPick={picked} />
        </div>
        <span role="status" className="sr-only">{copied ? "Link copied to clipboard" : ""}</span>
      </section>
    );
  }

  return (
    <div ref={wrap} className={`relative print:hidden ${className}`}>
      <button
        type="button"
        onClick={onButton}
        aria-expanded={open}
        aria-controls={id}
        aria-label="Share this page"
        className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[13px] text-soft transition-colors hover:border-accent hover:text-accent"
      >
        <ShareIcon size={15} />
        Share
      </button>
      {open && (
        <div
          id={id}
          role="dialog"
          aria-label="Share this page"
          className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-line bg-white p-3 shadow-[0_12px_40px_rgba(10,10,11,0.14)]"
        >
          <p className="px-1 text-xs font-medium text-muted">Share this page</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {copyButton}
            <Targets url={data.url} title={data.title} onPick={(k) => { picked(k); setOpen(false); }} />
          </div>
          <span role="status" className="sr-only">{copied ? "Link copied to clipboard" : ""}</span>
        </div>
      )}
    </div>
  );
}
