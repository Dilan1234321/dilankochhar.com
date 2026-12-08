import Image from "next/image";
import type { EntryImage } from "@/lib/graph";

/** A small 16:10 image for lists. Only real photos and screenshots are shown, never a placeholder. */
export default function Thumb({ image, className = "", sizes = "160px" }: { image: EntryImage; className?: string; sizes?: string }) {
  return (
    <span className={`relative block aspect-[16/10] overflow-hidden rounded-xl border border-line bg-[#F4F4F5] ${className}`}>
      <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover object-top" />
    </span>
  );
}
