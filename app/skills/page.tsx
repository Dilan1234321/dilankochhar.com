import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SkillLogo from "@/components/SkillLogo";
import { skillHref, usedSkills, usesOfSkill } from "@/lib/graph";
import { SKILLS, SKILL_KIND, TOOL_CATEGORIES, type SkillKey } from "@/lib/skills";

export const metadata: Metadata = {
  title: { absolute: "Skills and tech stack | Dilan Kochhar" },
  description:
    "Every tool and capability Dilan Kochhar has used, each linked to the projects, research and roles where he used it. No self-rated proficiency scores.",
  alternates: { canonical: "/skills" },
};

function Chip({ k }: { k: SkillKey }) {
  const n = usesOfSkill(k).length;
  return (
    <a
      href={skillHref(k)}
      className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-2.5 pr-3 text-[14px] text-ink transition-colors hover:border-accent hover:text-accent"
    >
      <SkillLogo k={k} />
      {SKILLS[k].label}
      <span className="text-muted">· {n}</span>
    </a>
  );
}

export default function SkillsPage() {
  const used = usedSkills();
  const capabilities = used.filter((k) => SKILL_KIND[k].kind === "capability");
  return (
    <div className="mx-auto max-w-3xl px-6">
      <SiteHeader />
      <main className="pt-8 pb-24 sm:pt-14">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Skills</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-soft">
          Every tool and capability here links to the work where I used it, with what I did. The number is how many
          pieces of work use it. There are no self-rated scores.
        </p>

        <section className="mt-14">
          <h2 className="border-b border-line pb-4 mb-5 text-2xl font-semibold tracking-tight">Capabilities</h2>
          <p className="mb-5 text-[15px] text-muted">What the work was about.</p>
          <ul className="flex flex-wrap gap-2">
            {capabilities.map((k) => (
              <li key={k}><Chip k={k} /></li>
            ))}
          </ul>
        </section>

        {TOOL_CATEGORIES.map((cat) => {
          const tools = used.filter((k) => {
            const s = SKILL_KIND[k];
            return s.kind === "tool" && s.category === cat;
          });
          if (!tools.length) return null;
          return (
            <section key={cat} className="mt-14">
              <h2 className="border-b border-line pb-4 mb-5 text-2xl font-semibold tracking-tight">{cat}</h2>
              <ul className="flex flex-wrap gap-2">
                {tools.map((k) => (
                  <li key={k}><Chip k={k} /></li>
                ))}
              </ul>
            </section>
          );
        })}
      </main>
    </div>
  );
}
