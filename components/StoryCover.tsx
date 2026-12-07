import Image from "next/image";
import type { Article } from "@/lib/articles";
import { dilly } from "@/lib/content";

/** The image for a story: a photo, or Dilly's logo with its companions on a soft green background. */
export default function StoryCover({
  cover,
  priority = false,
  sizes = "(min-width: 768px) 360px, 100vw",
  large = false,
}: {
  cover: Article["cover"];
  priority?: boolean;
  sizes?: string;
  /** Bigger logo and companions, for wide headers. */
  large?: boolean;
}) {
  if (cover.kind === "photo") {
    return (
      <Image
        src={cover.src}
        alt={cover.alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover ${cover.topLeft ? "object-left-top" : ""} transition-transform duration-500 group-hover:scale-[1.03]`}
      />
    );
  }
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-[#F3FDE8] transition-transform duration-500 group-hover:scale-[1.03]">
      <Image src="/dilly-logo.png" alt="Dilly" width={360} height={180} className={large ? "h-12 w-auto sm:h-20" : "h-10 w-auto sm:h-12"} />
      <div className="flex items-end gap-1.5 sm:gap-2">
        {dilly.companions.map((c) => (
          <Image key={c.name} src={c.src} alt="" width={96} height={96} className={large ? "h-11 w-11 object-contain sm:h-20 sm:w-20" : "h-9 w-9 object-contain sm:h-11 sm:w-11"} />
        ))}
      </div>
    </div>
  );
}
