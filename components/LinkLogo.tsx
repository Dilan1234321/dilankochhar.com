import Image from "next/image";
import { siAppstore, siGithub, siInstagram, siProducthunt } from "simple-icons";

const BRANDS = { github: siGithub, instagram: siInstagram, producthunt: siProducthunt, appstore: siAppstore };

/**
 * A small logo for an outside link or organization: a brand icon ("si:github"), a self-hosted
 * image ("/logos/ut.png"), LinkedIn's mark, or, when there is no logo, the first letter.
 */
export default function LinkLogo({ logo, label, size = 18 }: { logo?: string; label: string; size?: number }) {
  if (logo?.startsWith("si:")) {
    const b = BRANDS[logo.slice(3) as keyof typeof BRANDS];
    if (b)
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill={`#${b.hex === "000000" ? "0A0A0B" : b.hex}`} className="shrink-0">
          <path d={b.path} />
        </svg>
      );
  }
  if (logo === "linkedin")
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className="shrink-0">
        <rect width="24" height="24" rx="4" fill="#0A66C2" />
        <path fill="#fff" d="M6.5 9.5h2.6V18H6.5zM7.8 5.6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM10.7 9.5h2.5v1.2c.4-.7 1.3-1.4 2.6-1.4 2.7 0 3.2 1.8 3.2 4.1V18h-2.6v-4.1c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.2V18h-2.7z" />
      </svg>
    );
  if (logo?.startsWith("/"))
    return <Image src={logo} alt="" width={size} height={size} className="shrink-0 rounded-[4px] object-contain" style={{ width: size, height: size }} />;
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, fontSize: size * 0.55 }}
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-ink font-semibold text-white"
    >
      {label.charAt(0)}
    </span>
  );
}
