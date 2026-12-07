import type { Metadata } from "next";
import Link from "next/link";
import StoryCards from "@/components/StoryCards";
import { articles } from "@/lib/articles";
import { SITE } from "@/lib/profile";

const TITLE = "Stories by Dilan Kochhar";
const DESCRIPTION = "Stories from Dilan Kochhar on education, the Kochhar Foundation, Dilly, and building software.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/stories" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE}/stories`, siteName: "Dilan Kochhar", type: "website" },
};

export default function StoriesIndex() {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="mx-auto max-w-3xl px-6">
      <header className="flex items-center justify-between py-8">
        <a href="/" className="font-medium tracking-tight">Dilan Kochhar</a>
        <Link href="/about" className="text-sm text-soft hover:text-ink transition-colors">About</Link>
      </header>
      <section className="pt-10 pb-20 sm:pt-16">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Stories</h1>
        <div className="mt-10">
          <StoryCards stories={sorted} />
        </div>
      </section>
    </div>
  );
}
