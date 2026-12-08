import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import { experiences, formatRange } from "@/lib/experience";
import { imageFor } from "@/lib/graph";
import Thumb from "@/components/Thumb";
import LinkLogo from "@/components/LinkLogo";

export const metadata: Metadata = {
  title: { absolute: "Experience | Dilan Kochhar" },
  description:
    "Dilan Kochhar's roles: founder of Dilly, AI engineering intern at KVR Properties, co-founder of the Kochhar Foundation, and campus leadership at the University of Tampa.",
  alternates: { canonical: "/experience" },
};

export default function ExperienceIndex() {
  const groups = ["Professional", "Campus"] as const;
  return (
    <div className="mx-auto max-w-3xl px-6">
      <SiteHeader />
      <main className="pt-8 pb-24 sm:pt-14">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Experience</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-soft">
          Each role, what I did in it, and the work it led to. For the one-page version, see my{" "}
          <a href="/resume" className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent">résumé</a>.
        </p>
        {groups.map((g) => (
          <section key={g} className="mt-14">
            <h2 className="border-b border-line pb-4 text-2xl font-semibold tracking-tight">{g === "Campus" ? "Campus leadership" : "Professional"}</h2>
            <ul className="divide-y divide-line">
              {experiences
                .filter((e) => e.kind === g)
                .map((e) => {
                  const img = imageFor(`experience:${e.slug}`);
                  return (
                  <li key={e.slug}>
                    <a href={`/experience/${e.slug}`} className={`group grid gap-4 py-5 ${img ? "grid-cols-[96px_1fr] sm:grid-cols-[144px_1fr] sm:gap-5" : ""}`}>
                      {img && <Thumb image={img} sizes="144px" />}
                      <span>
                      <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <span className="inline-flex items-center gap-2 text-lg font-semibold text-ink group-hover:text-accent">
                          <LinkLogo logo={e.logo} label={e.org} size={22} />
                          {e.org}
                        </span>
                        <span className="text-sm text-muted">{formatRange(e.start, e.end)}</span>
                      </span>
                      <span className="mt-0.5 block text-[15px] text-soft">{e.title}</span>
                      <span className="mt-2 block text-[15px] leading-relaxed text-muted">{e.summary}</span>
                      </span>
                    </a>
                  </li>
                  );
                })}
            </ul>
          </section>
        ))}
      </main>
    </div>
  );
}
