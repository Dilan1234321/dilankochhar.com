import { SKILLS, glyphs, type SkillKey } from "@/lib/skills";

/** Brand colors that are too light to read on a pale chip fall back to ink. */
function readable(hex: string) {
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.72 ? "#0A0A0B" : `#${hex}`;
}

export default function SkillLogo({ k, size = 16 }: { k: SkillKey; size?: number }) {
  const s = SKILLS[k];
  if ("brand" in s) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill={readable(s.brand.hex)} className="shrink-0">
        <path d={s.brand.path} />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      fill="none"
      stroke="#52525B"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d={glyphs[s.glyph]} />
    </svg>
  );
}

/** A skill chip that opens the skill's page. */
export function SkillChip({ k }: { k: SkillKey }) {
  return (
    <a
      href={`/skills/${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`}
      className="inline-flex items-center gap-2 rounded-full border border-line bg-[#FAFAFA] py-1.5 pl-2.5 pr-3 text-[13px] text-ink transition-colors hover:border-accent hover:text-accent focus-visible:border-accent"
    >
      <SkillLogo k={k} />
      {SKILLS[k].label}
    </a>
  );
}
