import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import ProjectFilter from "@/components/ProjectFilter";
import { EntryLink } from "@/components/EntryList";
import Thumb from "@/components/Thumb";
import { SkillChip } from "@/components/SkillLogo";
import { collections, entries, TYPE_LABEL } from "@/lib/graph";
import { CAPABILITIES } from "@/lib/experience";

export const metadata: Metadata = {
  title: { absolute: "Projects and work | Dilan Kochhar" },
  description:
    "Everything Dilan Kochhar has built and researched: Dilly, client software and websites, machine learning work and the Kochhar Foundation. Filter by engineering, data science, design, product, leadership, education or growth.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const work = entries
    .filter((e) => e.type === "project" || e.type === "research")
    .sort((a, b) => b.date.localeCompare(a.date));
  const options = CAPABILITIES.map((c) => ({ ...c, count: work.filter((w) => w.capabilities.includes(c.key)).length })).filter((o) => o.count > 0);
  return (
    <div className="mx-auto max-w-3xl px-6">
      <SiteHeader />
      <main className="pt-8 pb-24 sm:pt-14">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Projects</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-soft">
          Everything I&apos;ve built or researched. Filter by the kind of work, or browse by{" "}
          <a href="/skills" className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent">skill</a>.
        </p>
        <div className="mt-8">
          <ProjectFilter options={options} total={work.length} />
        </div>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {work.map((w) => (
            <li key={w.id} data-capabilities={w.capabilities.join(" ")} className={`grid gap-4 py-6 ${w.image ? "sm:grid-cols-[200px_1fr] sm:gap-6" : ""}`}>
              {w.image && (
                <a href={w.href} tabIndex={-1} aria-hidden="true">
                  <Thumb image={w.image} sizes="(min-width: 640px) 200px, 100vw" />
                </a>
              )}
              <div>
              <p className="text-xs font-medium text-muted">
                <span className="text-accent">{TYPE_LABEL[w.type]}</span> · {w.kind} · {w.dateLabel}
              </p>
              <p className="mt-1">
                <EntryLink entry={w} className="text-xl font-semibold text-ink underline-offset-4 hover:text-accent hover:underline" />
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-soft">{w.summary}</p>
              <p className="mt-3 flex flex-wrap gap-1.5 text-xs text-muted">
                {w.capabilities.map((c) => (
                  <span key={c} className="rounded-full bg-[#F4F4F5] px-2.5 py-1">{CAPABILITIES.find((x) => x.key === c)?.label}</span>
                ))}
              </p>
              {w.skills.length > 0 && (
                <details className="mt-3">
                  <summary className="cursor-pointer text-[13px] font-medium text-accent">Skills · {w.skills.length}</summary>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {w.skills.map((k) => <li key={k}><SkillChip k={k} /></li>)}
                  </ul>
                </details>
              )}
              </div>
            </li>
          ))}
        </ul>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">Collections</h2>
          <p className="mt-2 text-[15px] text-muted">The same work, grouped by theme.</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {collections.map((c) => (
              <li key={c.slug}>
                <a href={`/collections/${c.slug}`} className="block h-full rounded-2xl border border-line p-5 transition-colors hover:border-accent">
                  <span className="font-semibold text-ink">{c.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-soft">{c.intro}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
