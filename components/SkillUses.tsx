import { SkillChip } from "@/components/SkillLogo";
import { SKILL_USES } from "@/lib/skillUses";
import type { SkillKey } from "@/lib/skills";

/** Each skill used in a piece of work, with how it was used. Same record as the skill page shows. */
export default function SkillUses({ id, skills }: { id: string; skills: SkillKey[] }) {
  const uses = SKILL_USES[id] ?? {};
  const explained = skills.filter((k) => uses[k]);
  const rest = skills.filter((k) => !uses[k]);
  return (
    <div>
      {explained.length > 0 && (
        <ul className="divide-y divide-line border-y border-line">
          {explained.map((k) => (
            <li key={k} className="grid gap-2 py-3 sm:grid-cols-[200px_1fr] sm:gap-6">
              <span>
                <SkillChip k={k} />
              </span>
              <span className="text-[15px] leading-relaxed text-soft">{uses[k]}</span>
            </li>
          ))}
        </ul>
      )}
      {rest.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {rest.map((k) => (
            <li key={k}>
              <SkillChip k={k} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
