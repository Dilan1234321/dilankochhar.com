import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "@/lib/caseStudies";
import ContactChoice from "@/components/ContactChoice";
import DillyLogo from "@/components/DillyLogo";
import StoryCards from "@/components/StoryCards";
import { sortedArticles } from "@/lib/articles";
import { HEARST_AWARD, TNF_NEWSLETTER, TNF_URL } from "@/lib/profile";
import { STRESS_RESEARCH } from "@/lib/research";
import { imageFor } from "@/lib/graph";
import Thumb from "@/components/Thumb";
import ContactForm from "@/components/ContactForm";
import EmailLink from "@/components/EmailLink";
import Skills from "@/components/Skills";
import { AVAILABILITY, BOOKING_URL, EMAIL, DILLY_EMAIL, GITHUB, LINKEDIN, dilly, software, websites, services, type Item } from "@/lib/content";
import SiteHeader from "@/components/SiteHeader";

// Rebuild daily so the availability month in the hero stays current.
export const revalidate = 86400;


function Arrow() {
  return (
    <span aria-hidden className="inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
      ↗
    </span>
  );
}

function SectionHead({ id, title, note }: { id: string; title: string; note?: string }) {
  return (
    <div id={id} className="scroll-mt-24 flex items-baseline justify-between gap-6 border-b border-line pb-4 mb-2">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">{title}</h2>
      {note && <p className="text-base sm:text-lg text-muted text-right">{note}</p>}
    </div>
  );
}

function Row({ item }: { item: Item }) {
  const host = item.url?.replace(/^https?:\/\//, "");
  const study = caseStudies.find((c) => c.name === item.name);
  const id = study
    ? `project:${study.slug}`
    : item.name === "Kochhar Foundation Learning Hub"
      ? "project:learning-hub"
      : item.name === "Kochhar Foundation"
        ? "project:kochhar-foundation-site"
        : "";
  const image = imageFor(id);
  const href = study ? `/work/${study.slug}` : item.name === "Kochhar Foundation Learning Hub" ? "/stories/kochhar-foundation-learning-hub" : item.url;
  return (
    <li className={`border-b border-line last:border-0 py-5 ${image ? "sm:grid sm:grid-cols-[176px_1fr] sm:gap-6" : ""}`}>
      {image &&
        (href ? (
          <a href={href} tabIndex={-1} aria-hidden="true" className="mb-4 block sm:mb-0">
            <Thumb image={image} sizes="(min-width: 640px) 176px, 100vw" />
          </a>
        ) : (
          <span className="mb-4 block sm:mb-0">
            <Thumb image={image} sizes="(min-width: 640px) 176px, 100vw" />
          </span>
        ))}
      <div>
      <div className="grid sm:grid-cols-[1fr_auto] gap-x-8 gap-y-1">
        <div>
          <h3 className="font-medium text-ink">
            {study ? (
              <Link href={`/work/${study.slug}`} className="hover:text-accent transition-colors">
                {item.name}
              </Link>
            ) : item.url ? (
              <a href={item.url} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">
                {item.name}
              </a>
            ) : (
              item.name
            )}
            <span className="ml-2 text-muted font-normal">{item.kind}</span>
          </h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-soft max-w-2xl">{item.blurb}</p>
        </div>
        <div className="text-sm text-muted sm:text-right whitespace-nowrap">
          {item.url ? (
            <a href={item.url} target="_blank" rel="noreferrer" className="group text-ink hover:text-accent transition-colors">
              {host} <Arrow />
            </a>
          ) : (
            <span>{item.label ?? item.year}</span>
          )}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-start gap-x-6 gap-y-2">
        <Skills skills={item.skills} />
        {study && (
          <Link href={`/work/${study.slug}`} className="text-[13px] font-medium text-accent hover:underline">
            How I built it →
          </Link>
        )}
      </div>
      </div>
    </li>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-6">
      {/* Nav */}
      <SiteHeader home />

      {/* Hero */}
      <section className="pt-12 pb-20 sm:pt-20 sm:pb-28 flex flex-col items-center text-center">
        <div className="relative h-40 w-40 sm:h-48 sm:w-48 rounded-full overflow-hidden ring-1 ring-line shadow-[0_8px_30px_rgba(10,10,11,0.08)]">
          <Image src="/headshot.jpg" alt="Dilan Kochhar" fill priority sizes="192px" className="object-cover" />
        </div>
        <h1 className="mt-8 text-4xl sm:text-5xl font-semibold tracking-tight text-balance">Dilan Kochhar</h1>
        <p className="mt-3 text-lg sm:text-xl font-medium tracking-tight text-ink">
          Founder. Engineer. Educational entrepreneur.
        </p>
        <p className="mt-4 text-lg text-soft max-w-xl text-balance leading-relaxed">
          I&apos;m the founder of <DillyLogo />, co-founder of the Kochhar Foundation, and a self-taught engineer building
          software at the intersection of AI, education and business.
        </p>
        <p className="mt-2 text-sm text-muted">Tampa Bay, FL · Miami, FL · New York, NY</p>
        <p className="mt-3 max-w-md text-sm text-soft text-balance">
          Our work in India was recognized by{" "}
          <a href={HEARST_AWARD} target="_blank" rel="noreferrer" className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
            Hearst
          </a>{" "}
          and featured by the{" "}
          <a href={TNF_NEWSLETTER} target="_blank" rel="noreferrer" className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
            Tamil Nadu Foundation
          </a>
          .
        </p>
        <p className="mt-6 rounded-full bg-[#F4F4F5] px-4 py-1.5 text-sm font-medium text-soft">{AVAILABILITY}</p>
        <iframe
          title="Stronger by Kanye West on Spotify"
          src="https://open.spotify.com/embed/track/4fzsfWzRhPawzqhX8Qt9F3?utm_source=generator&theme=0"
          width="100%"
          height="80"
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          className="mt-6 w-full max-w-sm rounded-xl border-0"
        />
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {BOOKING_URL ? (
            <>
              {/* With a booking link, the call is the primary action and email the secondary. */}
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-3d btn-navy">
                Book a call
              </a>
              <ContactChoice className="btn-3d btn-white">
                Get in touch
              </ContactChoice>
            </>
          ) : (
            <>
              <ContactChoice className="btn-3d btn-navy">
                Get in touch
              </ContactChoice>
              <a href="#software" className="btn-3d btn-white">
                See my work
              </a>
            </>
          )}
          <a href="/resume" className="btn-3d btn-white">
            Résumé
          </a>
        </div>
      </section>

      {/* Kochhar Foundation */}
      <section className="pb-20">
        <div id="foundation" className="scroll-mt-24 grid overflow-hidden rounded-3xl border border-line sm:grid-cols-[2fr_3fr]">
          <div className="relative aspect-[16/9] border-b border-line sm:aspect-auto sm:border-b-0 sm:border-r">
            <Image
              src="/foundation/kunnathur-students-2023.jpg"
              alt="Students at Kunnathur High School in Tamil Nadu, India, in front of a Tamil Nadu Foundation banner for the computer distribution."
              fill
              sizes="(min-width: 640px) 290px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="p-6 sm:p-8">
            <p className="text-sm font-medium text-accent">Co-founded with my dad in 2022</p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-balance">The Kochhar Foundation</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-soft">
              At 17, my dad and I started a charity to put computers in front of kids who had never used one. With the{" "}
              <a href={TNF_URL} target="_blank" rel="noreferrer" className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
                Tamil Nadu Foundation
              </a>
              , we built three computer labs in rural India reaching 5,000 children, with $22,312 raised and matched 1:1
              by Hearst Gives Back.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link href="/stories/kochhar-foundation-computers-rural-india" className="btn-3d btn-white">
                Read the story
              </Link>
              <a href={HEARST_AWARD} target="_blank" rel="noreferrer" className="group text-sm text-ink hover:text-accent transition-colors">
                Hearst&apos;s award write-up <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="pb-20">
        <div id="stories" className="scroll-mt-24 mb-6 flex items-center justify-between gap-6 border-b border-line pb-4">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">Stories</h2>
          <Link href="/stories" className="btn-3d btn-white">
            See all
          </Link>
        </div>
        <StoryCards stories={sortedArticles()} row />
      </section>

      {/* Dilly */}
      <section className="pb-20">
        <div id="dilly" className="scroll-mt-24 rounded-3xl border border-line p-6 sm:p-10">
          <div className="flex items-center justify-between gap-4">
            <a href={dilly.url} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-80">
              <Image src="/dilly-logo.png" alt="Dilly" width={360} height={180} className="h-10 w-auto" />
            </a>
            <a href={dilly.url} target="_blank" rel="noreferrer" className="group text-sm text-ink hover:text-accent transition-colors">
              trydilly.com <Arrow />
            </a>
          </div>

          <h2 className="mt-8">
            <span className="sr-only">{dilly.headline}</span>
            <Image
              src="/dilly-hero-headline.png"
              alt=""
              width={1400}
              height={373}
              sizes="(min-width: 640px) 520px, 90vw"
              className="h-auto w-full max-w-[520px]"
            />
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-soft max-w-2xl">
            <DillyLogo /> {dilly.lead}
          </p>

          {/* Companions */}
          <ul className="mt-8 grid grid-cols-6 gap-2 sm:gap-4">
            {dilly.companions.map((c) => (
              <li key={c.name} className="flex flex-col items-center text-center">
                <Image src={c.src} alt={c.name} width={96} height={96} sizes="(min-width: 640px) 80px, 48px" className="h-12 w-12 sm:h-20 sm:w-20 object-contain transition-transform hover:-translate-y-1" />
                <span className="mt-1.5 text-[11px] sm:text-xs text-muted">{c.name}</span>
              </li>
            ))}
          </ul>

          {/* How it works */}
          <ol className="mt-8 grid sm:grid-cols-3 gap-3">
            {dilly.steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl bg-[#F4F8FF] p-5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1C6EF2] text-xs font-bold text-white">{i + 1}</span>
                <h3 className="mt-3 font-semibold text-ink">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-soft">{step.text}</p>
              </li>
            ))}
          </ol>

          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6">
            {dilly.facts.map((f) => (
              <div key={f.k}>
                <dt className="text-[13px] text-muted">{f.k}</dt>
                <dd className="mt-1 text-sm font-medium text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>

          <figure className="mt-8">
            <a href="/presentations/harrington-pitch-2026" className="group block">
              <span className="relative block aspect-[3/2] overflow-hidden rounded-2xl border border-line">
                <Image
                  src="/photos/harrington-pitch-2026.jpg"
                  alt="Dilan Kochhar pitching Dilly at spARK Labs by ARK Invest, July 2026."
                  fill
                  sizes="(min-width: 768px) 640px, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </span>
            </a>
            <figcaption className="mt-2 text-sm text-muted">
              Pitching Dilly as a top-6 finalist in the Harrington Foundation Summer Entrepreneurship Program, July 2026.
            </figcaption>
          </figure>
          <Skills skills={dilly.skills} className="mt-6" />

          <div className="mt-8 flex flex-wrap gap-4">
            <a href={dilly.appStore} target="_blank" rel="noreferrer" className="btn-3d btn-dilly">
              <Image src="/dilly-app-icon.webp" alt="" width={96} height={96} className="h-7 w-7 rounded-lg ring-2 ring-white/70" />
              Get the app
            </a>
            <a href={dilly.url} target="_blank" rel="noreferrer" className="btn-3d btn-sky">Visit trydilly.com</a>
          </div>
        </div>
      </section>

      {/* Research */}
      <section className="pb-20">
        <div id="research" className="scroll-mt-24 overflow-hidden rounded-3xl border border-line">
          <div className="relative aspect-[16/9] border-b border-line">
            <Image src={STRESS_RESEARCH.photo.src} alt={STRESS_RESEARCH.photo.alt} fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
          </div>
          <div className="p-6 sm:p-10">
            <p className="text-sm font-medium text-accent">Undergraduate research · University of Tampa</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-balance">{STRESS_RESEARCH.shortTitle}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-soft max-w-2xl">
              Can machine learning tell stress apart from rest using the signals a wristband already records, for a
              person it has never seen? Cian McLaughlin and I tested three models on Empatica E4 data from 18 people and
              presented the results at UTampa&apos;s Fall 2026 Undergraduate Research Forum.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["Three models", "Logistic Regression, Random Forest and XGBoost on heart rate, EDA, pulse, motion and temperature"],
                ["Tested on new people", "leave-one-subject-out validation, 540 runs per model and label set"],
                ["Advised by Dr. Binod Rimal", "co-authored with Cian McLaughlin at the University of Tampa"],
              ].map(([k, v]) => (
                <li key={k} className="rounded-2xl bg-[#FAFAFA] p-4">
                  <p className="font-semibold text-ink">{k}</p>
                  <p className="mt-1 text-sm leading-relaxed text-soft">{v}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link href={STRESS_RESEARCH.path} className="btn-3d btn-white">
                Read the research
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Software */}
      <section className="pb-20">
        <SectionHead id="software" title="Software" note="Products, tools & agents" />
        <ul>{software.map((s) => <Row key={s.name} item={s} />)}</ul>
      </section>

      {/* Websites */}
      <section className="pb-20">
        <SectionHead id="websites" title="Websites" note="Designed & built for clients" />
        <ul>{websites.map((w) => <Row key={w.name} item={w} />)}</ul>
        <p className="mt-6">
          <a href="/projects" className="group text-sm font-medium text-ink hover:text-accent transition-colors">
            All projects, filterable by kind of work <Arrow />
          </a>
          <span className="mx-3 text-line">|</span>
          <a href="/skills" className="group text-sm font-medium text-ink hover:text-accent transition-colors">
            Browse by skill <Arrow />
          </a>
        </p>
      </section>

      {/* Services */}
      <section className="pb-20">
        <SectionHead id="services" title="Work with me" />
        <div className="mt-6 grid sm:grid-cols-3 gap-4">
          {services.map((s) => (
            <div key={s.name} className="rounded-2xl border border-line p-5">
              <h3 className="font-medium text-ink">{s.name}</h3>
              <p className="mt-1 text-sm text-accent font-medium">{s.price}</p>
              <p className="mt-3 text-sm leading-relaxed text-soft">{s.detail}</p>
            </div>
          ))}
        </div>
        {BOOKING_URL && (
          <div className="mt-8 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <p className="text-[15px] text-soft">Not sure what you need? Book a free intro call.</p>
              <p className="mt-1 text-sm text-muted">{AVAILABILITY}.</p>
            </div>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-3d btn-navy shrink-0">
              Book a call
            </a>
          </div>
        )}
      </section>

      {/* About */}
      <section className="pb-20">
        <SectionHead id="about" title="About" />
        <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-soft">
          <p>
            I&apos;m 20, a student at the University of Tampa, originally from New York, and self-taught as an engineer.
            I design and code everything I ship, from the first sketch to the production deploy.
          </p>
          <p>
            At 17, my dad and I co-founded the{" "}
            <span className="text-ink">Kochhar Foundation</span>. We raised over $22,000, matched 1:1 by Hearst Gives Back,
            and used it to build three computer labs in rural India that reach 5,000 children. Hearst honored my dad for it with a 2024 Hearst Gives Back Service Award. Today I&apos;m
            building <DillyLogo />, which teaches kids how to be smart with AI instead of depending on it.
          </p>
          <p className="pt-2">
            <Link href="/about" className="btn-3d btn-white">
              More about me
            </Link>
          </p>
        </div>
      </section>

      {/* Contact */}
      <footer id="contact" className="scroll-mt-24 border-t border-line py-16 text-center">
        <h2 className="text-2xl font-semibold tracking-tight">Let&apos;s build something.</h2>
        <p className="mt-2 text-[15px] text-soft">Tell me a bit about the project and I&apos;ll get back to you.</p>
        <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-line p-6 text-left sm:p-8">
          <ContactForm />
        </div>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
          <div className="space-y-1">
          <p className="text-[15px] text-soft">
            Or email me at{" "}
            <EmailLink email={EMAIL} className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
              {EMAIL}
            </EmailLink>
          </p>
          <p className="text-[15px] text-soft">
            For <DillyLogo /> inquiries:{" "}
            <EmailLink email={DILLY_EMAIL} className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
              {DILLY_EMAIL}
            </EmailLink>
          </p>
          </div>
          {BOOKING_URL && (
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-3d btn-white">
              Book a call
            </a>
          )}
        </div>
        <div className="mt-6 flex items-center justify-center gap-6 text-sm text-muted">
          <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-ink transition-opacity hover:opacity-70">
            <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
          </a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-ink transition-opacity hover:opacity-70">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <DillyLogo />
        </div>
        <p className="mt-10 text-xs text-muted">
          <Link href="/about" className="hover:text-ink underline-offset-4 hover:underline">About Dilan</Link> ·{" "}
          <Link href="/stories" className="hover:text-ink underline-offset-4 hover:underline">Stories</Link>
        </p>
        <p className="mt-2 text-xs text-muted">
          Web design in{" "}
          <Link href="/web-design/tampa-bay" className="hover:text-ink underline-offset-4 hover:underline">Tampa Bay</Link> ·{" "}
          <Link href="/web-design/miami" className="hover:text-ink underline-offset-4 hover:underline">Miami</Link> ·{" "}
          <Link href="/web-design/new-york" className="hover:text-ink underline-offset-4 hover:underline">New York</Link>
        </p>
        <p className="mt-4 text-xs text-muted">© {new Date().getFullYear()} Dilan Kochhar · University of Tampa</p>
      </footer>
    </div>
  );
}
