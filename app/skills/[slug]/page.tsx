import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SkillLogo from "@/components/SkillLogo";
import { EntryLink } from "@/components/EntryList";
import Thumb from "@/components/Thumb";
import { TYPE_LABEL, usedSkills, usesOfSkill } from "@/lib/graph";
import { SKILLS, SKILL_KIND, skillFromSlug, skillSlug } from "@/lib/skills";
import Share from "@/components/Share";

type Props = { params: { slug: string } };
export const dynamicParams = false;

export function generateStaticParams() {
  return usedSkills().map((k) => ({ slug: skillSlug(k) }));
}

export function generateMetadata({ params }: Props): Metadata {
  const k = skillFromSlug(params.slug);
  if (!k) return {};
  const label = SKILLS[k].label;
  const n = usesOfSkill(k).length;
  return {
    title: { absolute: `${label} | Dilan Kochhar's work` },
    description: `How Dilan Kochhar has used ${label}, in ${n} piece${n === 1 ? "" : "s"} of work, with what he built.`,
    alternates: { canonical: `/skills/${params.slug}` },
  };
}

export default function SkillPage({ params }: Props) {
  const k = skillFromSlug(params.slug);
  if (!k) notFound();
  const uses = usesOfSkill(k);
  if (!uses.length) notFound();
  const kind = SKILL_KIND[k];
  return (
    <div className="mx-auto max-w-3xl px-6">
      <SiteHeader />
      <main className="pt-8 pb-24 sm:pt-14">
        <a href="/skills" className="text-sm text-soft hover:text-ink">← All skills</a>
        <div className="mt-6 flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-[#FAFAFA]">
            <SkillLogo k={k} size={28} />
          </span>
          <div>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">{SKILLS[k].label}</h1>
            <p className="mt-1 text-sm text-muted">{kind.kind === "tool" ? `Tool · ${kind.category}` : "Capability"}</p>
          </div>
        </div>
        <p className="mt-6 text-lg leading-relaxed text-soft">
          Used in {uses.length} piece{uses.length === 1 ? "" : "s"} of work. Here is what I did with it in each.
        </p>

        <ul className="mt-10 divide-y divide-line border-y border-line">
          {uses.map(({ entry, how }) => (
            <li key={entry.id} className={`grid gap-4 py-5 ${entry.image ? "grid-cols-[96px_1fr] sm:grid-cols-[144px_1fr] sm:gap-5" : ""}`}>
              {entry.image && (
                <a href={entry.href} tabIndex={-1} aria-hidden="true">
                  <Thumb image={entry.image} sizes="144px" />
                </a>
              )}
              <div>
              <p className="text-xs font-medium text-muted">
                <span className="text-accent">{TYPE_LABEL[entry.type]}</span> · {entry.kind} · {entry.dateLabel}
              </p>
              <p className="mt-1">
                <EntryLink entry={entry} className="text-lg font-semibold text-ink underline-offset-4 hover:text-accent hover:underline" />
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-soft">{how ?? entry.summary}</p>
              </div>
            </li>
          ))}
        </ul>
        <Share variant="bar" label="Share this skill" className="mt-16 border-t border-line pt-8" />
      </main>
    </div>
  );
}
