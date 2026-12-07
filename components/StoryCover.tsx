import Image from "next/image";
import type { Article } from "@/lib/articles";
import { dilly } from "@/lib/content";

/** The image for a story: a photo, or Dilly's logo with its companions on a soft green background. */
export default function StoryCover({ cover, priority = false }: { cover: Article["cover"]; priority?: boolean }) {
  if (cover.kind === "photo") {
    return (
      <Image
        src={cover.src}
        alt={cover.alt}
        fill
        priority={priority}
        sizes="(min-width: 768px) 360px, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-[#F3FDE8] transition-transform duration-500 group-hover:scale-[1.03]">
      <Image src="/dilly-logo.png" alt="Dilly" width={360} height={180} className="h-10 w-auto sm:h-12" />
      <div className="flex items-end gap-1.5 sm:gap-2">
        {dilly.companions.slice(0, 5).map((c) => (
          <Image key={c.name} src={c.src} alt="" width={64} height={64} className="h-10 w-10 object-contain sm:h-12 sm:w-12" />
        ))}
      </div>
    </div>
  );
}
