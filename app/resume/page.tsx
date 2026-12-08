import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import PrintButton from "@/components/PrintButton";
import LinkLogo from "@/components/LinkLogo";
import { EMAIL, LINKEDIN } from "@/lib/content";
import { education, experiences, formatMonth, formatRange, honors, presentations } from "@/lib/experience";
import { skillHref, usedSkills } from "@/lib/graph";
import { SKILLS, SKILL_KIND, TOOL_CATEGORIES } from "@/lib/skills";
import { SITE } from "@/lib/profile";

export const metadata: Metadata = {
  title: { absolute: "Résumé | Dilan Kochhar" },
  description:
    "Dilan Kochhar's résumé: founder of Dilly, AI engineering intern at KVR Properties, co-founder of the Kochhar Foundation, Data Science at the University of Tampa. Every line links to the work behind it.",
  alternates: { canonical: "/resume" },
};

const link = "underline decoration-line underline-offset-4 hover:decoration-accent print:no-underline";

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-10 border-b border-ink/80 pb-1.5 text-sm font-semibold uppercase tracking-wider text-ink print:mt-5">{children}</h2>;
}

export default function ResumePage() {
  const used = usedSkills();
  return (
    <div className="mx-auto max-w-3xl px-6 print:max-w-none print:px-0">
      <div className="print:hidden">
        <SiteHeader />
      </div>
      <main className="pt-8 pb-24 sm:pt-14 print:p-0 print:text-[11px]">
        <div className="mb-8 flex flex-wrap gap-3 print:hidden">
          <PrintButton />
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn-3d btn-white">Download PDF</a>
        </div>

        <header className="text-center">
          <h1 className="text-4xl font-semibold tracking-tight print:text-2xl">Dilan Kochhar</h1>
          <p className="mt-2 text-sm text-soft">
            New York, NY · Tampa, FL · <a href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a> ·{" "}
            <a href={LINKEDIN} className={link}>linkedin.com/in/dilan-k</a> · <a href={SITE} className={link}>dilankochhar.com</a>
          </p>
        </header>

        <H2>Education</H2>
        <div className="mt-3 flex flex-wrap justify-between gap-x-6">
          <p className="inline-flex items-center gap-2 font-semibold text-ink">
            <LinkLogo logo={education.logo} label={education.school} size={16} />
            {education.school}
          </p>
          <p className="text-sm text-muted">Expected {education.expected}</p>
        </div>
        <p className="text-[15px] text-soft print:text-[11px]">
          {education.degree} · Minors in {education.minors.join(" & ")} · {education.honors}
        </p>

        {(["Professional", "Campus"] as const).map((kind) => (
          <section key={kind}>
            <H2>{kind === "Professional" ? "Professional experience" : "Campus involvement"}</H2>
            {experiences
              .filter((e) => e.kind === kind)
              .map((e) => (
                <div key={e.slug} className="mt-4 break-inside-avoid">
                  <div className="flex flex-wrap justify-between gap-x-6">
                    <a href={`/experience/${e.slug}`} className={`inline-flex items-center gap-2 font-semibold text-ink ${link}`}>
                      <LinkLogo logo={e.logo} label={e.org} size={16} />
                      {e.org}
                    </a>
                    <p className="text-sm text-muted">{formatRange(e.start, e.end)}</p>
                  </div>
                  <p className="text-[15px] italic text-soft print:text-[11px]">
                    {e.titles ? e.titles.join(" | ") : e.title} · {e.location}
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-soft marker:text-muted print:text-[11px]">
                    {[...e.contributions, ...(e.teamOutcomes ?? [])].map((c) => <li key={c}>{c}</li>)}
                  </ul>
                </div>
              ))}
          </section>
        ))}

        <H2>Research and presentations</H2>
        <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-soft print:text-[11px]">
          {presentations.map((p) => (
            <li key={p.slug}>
              <a href={`/presentations/${p.slug}`} className={`font-medium text-ink ${link}`}>{p.title}</a>, {p.host}. {p.when ?? formatMonth(p.date)}.
            </li>
          ))}
        </ul>

        <H2>Honors and awards</H2>
        <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-soft print:text-[11px]">
          {honors.map((h) => (
            <li key={h.title}>
              <span className="font-medium text-ink">{h.title}</span>, {formatMonth(h.date)}. {h.detail}
            </li>
          ))}
        </ul>

        <H2>Skills</H2>
        <dl className="mt-3 space-y-1.5 text-[15px] print:text-[11px]">
          {TOOL_CATEGORIES.map((cat) => {
            const tools = used.filter((k) => {
              const s = SKILL_KIND[k];
              return s.kind === "tool" && s.category === cat;
            });
            if (!tools.length) return null;
            return (
              <div key={cat} className="sm:flex sm:gap-2">
                <dt className="font-medium text-ink">{cat}:</dt>
                <dd className="text-soft">
                  {tools.map((k, i) => (
                    <span key={k}>
                      <a href={skillHref(k)} className={link}>{SKILLS[k].label}</a>
                      {i < tools.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </dd>
              </div>
            );
          })}
        </dl>
      </main>
    </div>
  );
}
