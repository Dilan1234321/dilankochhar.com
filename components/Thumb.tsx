import Image from "next/image";
import type { EntryImage } from "@/lib/graph";

/** A small 16:10 image for lists. Without a real image it shows a quiet label instead of a stock photo. */
export default function Thumb({ image, label, className = "", sizes = "160px" }: { image?: EntryImage; label: string; className?: string; sizes?: string }) {
  return (
    <span className={`relative block aspect-[16/10] overflow-hidden rounded-xl border border-line bg-[#F4F4F5] ${className}`}>
      {image ? (
        <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover object-top" />
      ) : (
        <span className="flex h-full items-center justify-center px-2 text-center text-xs font-medium text-muted">{label}</span>
      )}
    </span>
  );
}
