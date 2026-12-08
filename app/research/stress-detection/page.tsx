import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import ContactChoice from "@/components/ContactChoice";
import ContinueReading from "@/components/ContinueReading";
import DetailLevels from "@/components/DetailLevels";
import ReferencedIn from "@/components/ReferencedIn";
import SkillUses from "@/components/SkillUses";
import { anchorId, revisionOf } from "@/lib/graph";
import { PERSON_ID, SITE } from "@/lib/profile";
import { STRESS_RESEARCH as R } from "@/lib/research";
import Share from "@/components/Share";

const URL = `${SITE}${R.path}`;
const TITLE = "Decoding stress: predicting mental states from wearable sensor data | Dilan Kochhar";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: R.description,
  alternates: { canonical: R.path },
  authors: [{ name: "Dilan Kochhar", url: SITE }],
  openGraph: {
    title: R.title,
    description: R.description,
    url: URL,
    siteName: "Dilan Kochhar",
    type: "article",
    images: [{ url: `${SITE}${R.photo.src}`, width: R.photo.width, height: R.photo.height, alt: R.photo.alt }],
  },
  twitter: { card: "summary_large_image", title: R.title, description: R.description, images: [`${SITE}${R.photo.src}`] },
};

const link = "text-ink underline decoration-line underline-offset-4 hover:decoration-accent";

function H2({ children }: { children: string }) {
  return <h2 id={anchorId(children)} className="scroll-mt-24 pt-6 text-2xl font-semibold tracking-tight text-ink">{children}</h2>;
}

const LEVEL: Record<string, "overview" | "professional" | "technical"> = {
  "Why it matters": "professional",
  "The data": "technical",
  "How we prepared it": "technical",
  "How we tested it": "technical",
  "What we found": "overview",
  "What's next": "professional",
  "Skills used": "technical",
  "Acknowledgements and references": "professional",
};

const SIGNALS = [
  ["Heart rate (HR)", "Beats per minute, derived by the wristband."],
  ["Electrodermal activity (EDA)", "Changes in skin conductance tied to arousal of the nervous system."],
  ["Blood volume pulse (BVP)", "The optical pulse signal the heart rate comes from."],
  ["Motion (ACC x, y, z)", "Accelerometer data, so movement isn't mistaken for a stress response."],
  ["Skin temperature (TEMP)", "Peripheral temperature, which can shift with stress and with the room."],
];

const FINDINGS = [
  [
    "Stress is hard to generalize.",
    "Accuracy was moderate, but F1-scores stayed low for all three models. Spotting stressful periods reliably in someone the model has never seen is much harder than it sounds.",
  ],
  [
    "Lab labels beat survey labels.",
    "Models trained on the experimental stress periods did better than models trained on self-reported stress, across overall scores, per-person scores and feature importance. XGBoost did best on the experimental labels and Random Forest on the survey labels.",
  ],
  [
    "Heart rate led the experimental labels.",
    "For the experimental labels, heart rate was the top predictor in all three models. For the survey labels, the models leaned on a mix of signals instead.",
  ],
  [
    "Averages hide people.",
    "Results varied a lot from person to person. The models worked reasonably well for some participants and almost not at all for others, which points to individual physiological differences.",
  ],
];

export default function StressResearchPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ResearchProject",
        "@id": `${URL}#project`,
        name: "Decoding Stress: Predicting Mental States from Wearable Sensor Data Using Machine Learning",
        description: R.description,
        url: URL,
        image: `${SITE}${R.photo.src}`,
        parentOrganization: { "@type": "CollegeOrUniversity", name: R.school.name, url: R.school.url },
        member: [
          { "@type": "Person", name: "Cian McLaughlin" },
          { "@id": PERSON_ID, "@type": "Person", name: "Dilan Kochhar", url: SITE },
          { "@type": "Person", name: "Binod Rimal", honorificPrefix: "Dr.", jobTitle: "Faculty advisor" },
        ],
        keywords: ["machine learning", "stress detection", "wearable sensors", "Empatica E4", "XGBoost", "random forest", "leave-one-subject-out validation"],
        citation: R.references.map((r) => r.url),
      },
      {
        "@type": "WebPage",
        "@id": `${URL}#page`,
        url: URL,
        name: TITLE,
        description: R.description,
        about: { "@id": `${URL}#project` },
        author: { "@id": PERSON_ID },
        primaryImageOfPage: `${SITE}${R.photo.src}`,
      },
    ],
  };

  return (
    <div className="px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SiteHeader share={false} className="mx-auto max-w-5xl" />
      <ContinueReading id="research:stress-detection" revision={revisionOf(JSON.stringify([R.description, FINDINGS, SIGNALS]))} />

      <article className="pt-8 pb-24 sm:pt-14">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-medium text-accent">Undergraduate research</span>
          <h1 className="mt-5 text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-tight text-balance">
            Decoding stress: predicting mental states from wearable sensor data
          </h1>
          <p className="mt-5 text-lg sm:text-xl leading-relaxed text-soft text-pretty">
            Can machine learning tell stress apart from rest using the signals a wristband already records, for a person
            it has never seen before?
          </p>
          <dl className="mt-8 grid gap-4 border-y border-line py-5 sm:grid-cols-3">
            {R.authors.map((m) => (
              <div key={m.name}>
                <dt className="font-medium text-ink">{m.name}</dt>
                <dd className="mt-0.5 text-sm text-muted">{m.role}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="text-sm text-muted">
              {R.school.name} · Presented at the {R.event}
            </p>
            <Share />
          </div>
        </div>

        <figure className="mx-auto mt-10 max-w-3xl">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line">
            <Image src={R.photo.src} alt={R.photo.alt} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
          </div>
          <figcaption className="mt-3 text-sm text-muted">{R.photo.alt}</figcaption>
        </figure>

        <section aria-labelledby="poster-heading" className="mx-auto mt-10 max-w-3xl rounded-3xl border border-line bg-[#FAFAFA] p-5 sm:p-6">
          <div className="grid items-center gap-5 sm:grid-cols-[240px_1fr]">
            <a href={R.poster.pdf} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-xl border border-line bg-white">
              <Image src={R.poster.image} alt="The Decoding Stress research poster." width={R.poster.width} height={R.poster.height} sizes="240px" className="h-auto w-full" />
            </a>
            <div>
              <h2 id="poster-heading" className="text-lg font-semibold text-ink">The poster</h2>
              <p className="mt-1 text-[15px] leading-relaxed text-soft">
                The full poster we presented, with the methods, charts and results.
              </p>
              <a href={R.poster.pdf} target="_blank" rel="noreferrer" className="btn-3d btn-white mt-4 inline-flex">
                View the poster (PDF)
              </a>
            </div>
          </div>
        </section>

        <div className="mx-auto mt-12 max-w-2xl">
          <p className="text-xl sm:text-[22px] leading-relaxed text-ink text-pretty">
            In Fall 2026, Cian McLaughlin and I did undergraduate machine learning research at the University of Tampa,
            advised by Dr. Binod Rimal. We tested whether three algorithms could separate stressful from non-stressful
            periods using signals from the Empatica E4 wristband, and we tested every model on a person it had never
            seen.
          </p>

          <DetailLevels initial="professional">
          <div className="mt-6 space-y-6 text-[18px] leading-[1.75] text-soft">
            <section data-level={LEVEL["Why it matters"]} className="space-y-6">
            <H2>Why it matters</H2>
            <p className="text-pretty">
              Long-term stress hurts mental well-being, physical health and quality of life. Wearables make it possible
              to watch the body&apos;s stress signals all day, and machine learning could turn those signals into
              something useful. The catch is that everyone&apos;s body responds a little differently, which makes it hard
              to build one model that works for everybody. That&apos;s the problem we set out to measure.
            </p>

            </section>
            <section data-level={LEVEL["The data"]} className="space-y-6">
            <H2>The data</H2>
            <p className="text-pretty">
              The poster is built on Cian&apos;s dataset: a public{" "}
              <a href={R.dataset.url} target="_blank" rel="noreferrer" className={link}>
                PhysioNet dataset
              </a>{" "}
              of 18 participants who wore an Empatica E4 wristband. It records when each person went through an
              experimentally induced stress period or a rest period, and how stressed they said they felt after each one,
              on a 1 to 10 scale. We used five signals:
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {SIGNALS.map(([k, v]) => (
                <div key={k} className="rounded-2xl border border-line p-4">
                  <p className="text-[15px] font-semibold text-ink">{k}</p>
                  <p className="mt-1 text-[15px] leading-relaxed">{v}</p>
                </div>
              ))}
            </div>

            </section>
            <section data-level={LEVEL["How we prepared it"]} className="space-y-6">
            <H2>How we prepared it</H2>
            <p className="text-pretty">
              We cleaned the raw signals and aligned them to one-second intervals, the finest resolution the sampling
              rates support. Each second became one sample. We trimmed the first and last rest periods so every recording
              starts and ends with stress, which improves the balance between the two classes.
            </p>
            <p className="text-pretty">Then we built two sets of labels from the same signals:</p>
            <ul className="space-y-3">
              <li className="rounded-2xl bg-[#FAFAFA] p-4 text-[16px] leading-relaxed">
                <span className="font-semibold text-ink">Experimental labels.</span> The induced stress periods versus the
                rest periods, set by the study.
              </li>
              <li className="rounded-2xl bg-[#FAFAFA] p-4 text-[16px] leading-relaxed">
                <span className="font-semibold text-ink">Survey labels.</span> Each person&apos;s own stress rating, with
                ratings of 5 or higher counted as stress.
              </li>
            </ul>

            </section>
            <section data-level={LEVEL["How we tested it"]} className="space-y-6">
            <H2>How we tested it</H2>
            <p className="text-pretty">
              We trained Logistic Regression, Random Forest and XGBoost separately on each label set. To test them we used
              leave-one-subject-out validation: train on 17 participants, test on the one held out, and repeat until every
              participant has been the test subject. Testing on an unseen person mirrors the real world, where a model has
              to work for someone new.
            </p>
            <p className="text-pretty">
              For every held-out participant we ran 30 replicates per model and label set, varying randomized
              hyperparameters and the model&apos;s random state, for 540 runs per model and label set. We measured
              accuracy, precision, recall, F1-score and AUC for each participant, so we could see whether a model worked
              for some people but not others.
            </p>

            </section>
            <section data-level={LEVEL["What we found"]} className="space-y-6">
            <H2>What we found</H2>
            <ul className="space-y-3">
              {FINDINGS.map(([k, v]) => (
                <li key={k} className="rounded-2xl bg-[#FAFAFA] p-4 text-[16px] leading-relaxed">
                  <span className="font-semibold text-ink">{k}</span> {v}
                </li>
              ))}
            </ul>
            <p className="text-pretty">
              Together, these results set a baseline for general, one-size-fits-all stress detection from wearables, and
              they show how far it still has to go.
            </p>

            </section>
            <section data-level={LEVEL["What's next"]} className="space-y-6">
            <H2>{"What's next"}</H2>
            <p className="text-pretty">
              The next step is approaches that account for each participant, such as personalized models, and
              time-series deep learning such as Gated Recurrent Units (GRUs), which can capture how physiological signals
              change over time and may cope better with individual differences.
            </p>

            </section>
            <section data-level={LEVEL["Skills used"]} className="space-y-6">
            <H2>Skills used</H2>
            <SkillUses id="research:stress-detection" skills={["machineLearning", "xgboost"]} />
            </section>
            <section data-level={LEVEL["Acknowledgements and references"]} className="space-y-6">
            <H2>Acknowledgements and references</H2>
            <p className="text-pretty">
              Thanks to the University of Tampa&apos;s Office of Undergraduate Research and Inquiry for supporting this
              research.
            </p>
            <ul className="space-y-3 text-[15px] leading-relaxed">
              {R.references.map((r) => (
                <li key={r.url}>
                  {r.text}{" "}
                  <a href={r.url} target="_blank" rel="noreferrer" className={`break-all ${link}`}>
                    {r.url.replace(/^https:\/\//, "")}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted">
              Undergraduate research presented at the {R.school.name}, not a peer-reviewed publication.
            </p>
            </section>
          </div>
          </DetailLevels>

          <Share variant="bar" label="Share this research" className="mt-16 border-t border-line pt-8" />
          <ReferencedIn id="research:stress-detection" className="mt-16" />

          <aside className="mt-16 rounded-3xl border border-line bg-[#FAFAFA] p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <Image src="/headshot.jpg" alt="Dilan Kochhar" width={128} height={128} className="h-16 w-16 shrink-0 rounded-full object-cover" />
              <div>
                <p className="font-medium text-ink">Dilan Kochhar</p>
                <p className="mt-1 text-[15px] leading-relaxed text-soft">
                  Self-taught educational entrepreneur. Founder of Dilly and co-founder of the Kochhar Foundation.
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/about" className="btn-3d btn-white">
                More about me
              </Link>
              <ContactChoice className="btn-3d btn-white" context={{ title: R.title, url: URL, intent: "research" }}>
                Discuss this research
              </ContactChoice>
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}
