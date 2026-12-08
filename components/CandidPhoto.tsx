import Image from "next/image";
import { Caveat } from "next/font/google";

const hand = Caveat({ subsets: ["latin"], weight: ["700"], display: "swap" });

/**
 * The candid car photo with a hand-drawn arrow pointing at Dilan (right, white jacket).
 * The SVG uses the photo's own 1093×820 coordinates, so the arrow stays on target at any size.
 */
export default function CandidPhoto() {
  return (
    <figure>
      <div className="relative aspect-[1093/820] overflow-hidden rounded-3xl border border-line">
        <Image src="/photos/friends-candid.jpg" alt="Dilan Kochhar, right, in a car selfie with two friends." fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
        <svg viewBox="0 0 1093 820" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <filter id="hand-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.55" />
            </filter>
          </defs>
          <g filter="url(#hand-shadow)" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
            {/* a slightly wobbly curve, like it was drawn in one go */}
            <path d="M1012 262 C 1022 200, 1004 150, 962 132 C 920 114, 878 128, 846 158 C 838 165, 832 171, 826 177" />
            {/* arrowhead */}
            <path d="M826 177 L 862 168" />
            <path d="M826 177 L 838 142" />
          </g>
          <text
            x="1004"
            y="325"
            textAnchor="middle"
            className={hand.className}
            fontSize="78"
            fill="#FFFFFF"
            filter="url(#hand-shadow)"
            transform="rotate(-8 1004 325)"
          >
            me!
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 text-sm text-muted">Off the clock with friends.</figcaption>
    </figure>
  );
}
