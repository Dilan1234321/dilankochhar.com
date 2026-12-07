import Image from "next/image";
import { dilly } from "@/lib/content";

/**
 * The Dilly logo, sized to sit inline with surrounding text. Links to the Dilly site, except
 * when `link={false}` because it already sits inside another link (a link can't contain a link).
 */
export default function DillyLogo({ className = "", link = true }: { className?: string; link?: boolean }) {
  const img = (
    <Image
      src="/dilly-logo.png"
      alt="Dilly"
      width={360}
      height={180}
      className={`inline-block h-[1.15em] w-auto align-[-0.3em] ${className}`}
    />
  );
  if (!link) return img;
  return (
    <a href={dilly.url} target="_blank" rel="noreferrer" aria-label="Dilly" className="inline-block transition-opacity hover:opacity-80">
      {img}
    </a>
  );
}
