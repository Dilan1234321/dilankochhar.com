import { SkillChip } from "@/components/SkillLogo";
import type { SkillKey } from "@/lib/skills";

/** A collapsible list of skills. Each chip opens that skill's page. Uses <details>, so it works without JS. */
export default function Skills({ skills, className = "" }: { skills: SkillKey[]; className?: string }) {
  return (
    <details className={`group/skills ${className}`}>
      <summary className="inline-flex cursor-pointer list-none select-none items-center gap-1.5 text-[13px] font-medium text-accent hover:underline [&::-webkit-details-marker]:hidden">
        Skills
        <span className="text-muted font-normal">· {skills.length}</span>
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="transition-transform group-open/skills:rotate-180"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <ul className="mt-3 flex flex-wrap gap-2">
        {skills.map((k) => (
          <li key={k}>
            <SkillChip k={k} />
          </li>
        ))}
      </ul>
    </details>
  );
}
