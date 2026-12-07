"use client";

import { useEffect, useState } from "react";
import DillyLogo from "@/components/DillyLogo";
import EmailLink from "@/components/EmailLink";
import { DILLY_EMAIL, EMAIL } from "@/lib/content";
import { INTENTS, contextBody, contextSubject, intentOf, type ContactContext, type IntentKey } from "@/lib/contact";

/**
 * A button that opens a small popup asking who the visitor wants to reach:
 * Dilan directly, or Dilly. Each option is an EmailLink, so the "email didn't
 * open?" fallback still works.
 */
export default function ContactChoice({
  className,
  children,
  context,
}: {
  className?: string;
  children: React.ReactNode;
  /** When set, the popup leads with an email about this page, prefilled with its title and link. */
  context?: ContactContext;
}) {
  const [open, setOpen] = useState(false);
  const [intent, setIntent] = useState<IntentKey>(context?.intent ?? "general");
  const route = intentOf(intent);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const option =
    "group block rounded-2xl border border-line p-4 transition-colors hover:border-accent focus-visible:border-accent";

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)} aria-haspopup="dialog">
        {children}
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-6" onClick={() => setOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-choice-title"
            className="relative w-full max-w-sm rounded-3xl bg-white p-7 text-left shadow-[0_20px_60px_rgba(10,10,11,0.2)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-[#f4f4f5] hover:text-ink"
            >
              ✕
            </button>
            <h2 id="contact-choice-title" className="text-lg font-semibold tracking-tight text-ink">
              Get in touch
            </h2>
            <p className="mt-1 text-[15px] text-soft">What can I help with?</p>
            {context && (
              <div className="mt-5 rounded-2xl bg-[#FAFAFA] p-4">
                <p className="text-xs font-medium text-muted">About this page</p>
                <p className="mt-0.5 text-[15px] font-medium text-ink">{context.title}</p>
                <label htmlFor="contact-intent" className="mt-3 block text-xs font-medium text-muted">
                  I&apos;m writing about
                </label>
                <select
                  id="contact-intent"
                  value={intent}
                  onChange={(e) => setIntent(e.target.value as IntentKey)}
                  className="mt-1 block w-full rounded-xl border border-line bg-white px-3 py-2 text-[15px] text-ink focus:border-accent focus:outline-none"
                >
                  {INTENTS.map((i) => (
                    <option key={i.key} value={i.key}>{i.label}</option>
                  ))}
                </select>
                <EmailLink
                  email={route.email}
                  subject={contextSubject(intent, context.title)}
                  body={contextBody(context)}
                  className="btn-3d btn-navy mt-4 w-full justify-center"
                >
                  Email me about this
                </EmailLink>
                <p className="mt-2 text-xs text-muted">Opens your email with this page&apos;s title and link filled in. You can edit everything.</p>
              </div>
            )}
            <div className="mt-5 space-y-3">
              <EmailLink email={EMAIL} className={option}>
                <span className="block font-medium text-ink transition-colors group-hover:text-accent">Work with me</span>
                <span className="mt-0.5 block text-sm text-soft">Projects, hiring and everything else</span>
                <span className="mt-2 block text-sm text-muted">{EMAIL}</span>
              </EmailLink>
              <EmailLink email={DILLY_EMAIL} className={option}>
                <span className="block font-medium text-ink transition-colors group-hover:text-accent">
                  <DillyLogo link={false} /> inquiries
                </span>
                <span className="mt-0.5 block text-sm text-soft">Press, schools, partnerships and app support</span>
                <span className="mt-2 block text-sm text-muted">{DILLY_EMAIL}</span>
              </EmailLink>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
