/**
 * The site's content graph. Every piece of work, story, research project, role and
 * presentation gets a stable ID ("project:sage", "story:why-i-built-dilly") and typed
 * relationships, so skill pages, backlinks, collections and the résumé are generated from
 * one set of records instead of copied text. validateGraph() runs at build time and fails
 * the build on a broken reference.
 */
import { existsSync } from "fs";
import path from "path";
import { articles, sortedArticles } from "./articles";
import { caseStudies } from "./caseStudies";
import { dilly, software, websites } from "./content";
import { experiences, presentations, honors, formatMonth, formatRange, type Capability } from "./experience";
import { STRESS_RESEARCH } from "./research";
import { SKILL_USES } from "./skillUses";
import { SKILLS, skillSlug, type SkillKey } from "./skills";

export type EntryType = "project" | "research" | "story" | "experience" | "presentation";

export type Entry = {
  id: string;
  type: EntryType;
  title: string;
  /** Short label under the title, e.g. "Machine learning service". */
  kind: string;
  summary: string;
  href: string;
  /** For sorting and display: "2026", "2026-11-23", "2025-06". */
  date: string;
  dateLabel: string;
  skills: SkillKey[];
  capabilities: Capability[];
  /** Outside link, when the work lives somewhere else too. */
  url?: string;
  status: "published" | "draft";
  image?: EntryImage;
};

export type EntryImage = { src: string; alt: string };

/**
 * One image per piece of content. Client sites are screenshots of the live site's homepage.
 * Anything without a real photo is left out rather than given a stock picture.
 */
const IMAGES: Record<string, EntryImage> = {
  "project:dilly": { src: "/work/dilly.jpg", alt: "The Dilly website: AI-Smart, not AI-Dependent, with three companions." },
  "project:n-plus-1-talent": { src: "/work/n-plus-1-talent.jpg", alt: "The N+1 Talent homepage: AI, Data & Infrastructure Talent." },
  "project:erickson-flooring": { src: "/work/erickson-flooring.jpg", alt: "The Erickson Flooring homepage: Vinyl, Perfected For a Lifetime." },
  "project:nomi-bar": { src: "/work/nomi-bar.jpg", alt: "The Nomi Bar homepage, with a photo of the izakaya's bar." },
  "project:taken-time-to-design": { src: "/work/taken-time-to-design.jpg", alt: "The Taken Time to Design homepage." },
  "project:mu-epsilon-delta": { src: "/work/mu-epsilon-delta.jpg", alt: "The Mu Epsilon Delta chapter site: Building the future of medicine." },
  "project:utampa-akpsi": { src: "/work/utampa-akpsi.jpg", alt: "The UTampa Alpha Kappa Psi chapter site." },
  "project:learning-hub": { src: "/foundation/learning-hub-2026.jpg", alt: "The Kochhar Foundation Learning Hub homepage." },
  "project:kochhar-foundation-site": { src: "/foundation/buying-laptops-2023.jpg", alt: "Buying laptops for the Kochhar Foundation's first computer delivery, 2023." },
  "research:stress-detection": { src: "/research/stress-poster-2026.jpg", alt: "Dilan Kochhar and Cian McLaughlin with their poster at UTampa's Fall 2026 Undergraduate Research Forum." },
  "experience:dilly": { src: "/photos/harrington-pitch-2026.jpg", alt: "Pitching Dilly at spARK Labs by ARK Invest during the Harrington Foundation Summer Entrepreneurship Program, July 2026." },
  "presentation:tnf-charity-event-2024": { src: "/video/tnf-talk-2024-poster.jpg", alt: "Dilan Kochhar speaking on stage at the Tamil Nadu Foundation's charity event, May 2024." },
  "presentation:harrington-pitch-2026": { src: "/photos/harrington-pitch-2026.jpg", alt: "Dilan Kochhar pitching Dilly at spARK Labs by ARK Invest, July 2026." },
  "experience:kochhar-foundation": { src: "/foundation/kunnathur-students-2023.jpg", alt: "Students at Kunnathur High School in Tamil Nadu, India, at the computer distribution." },
  "experience:alpha-kappa-psi": { src: "/work/utampa-akpsi.jpg", alt: "The UTampa Alpha Kappa Psi chapter site Dilan built." },
  "experience:mu-epsilon-delta": { src: "/photos/mu-epsilon-delta-event.jpg", alt: "Dilan Kochhar with Mu Epsilon Delta members at a chapter event." },
  "presentation:decoding-stress-poster": { src: "/research/stress-poster-2026.jpg", alt: "Dilan Kochhar and Cian McLaughlin with their poster at UTampa's Fall 2026 Undergraduate Research Forum." },
};

export function imageFor(id: string): EntryImage | undefined {
  return IMAGES[id];
}

export const TYPE_LABEL: Record<EntryType, string> = {
  project: "Project",
  research: "Research",
  story: "Story",
  experience: "Experience",
  presentation: "Presentation",
};

const plain = (t: string) => t.replace(/\*\*(.+?)\*\*/g, "$1").replace(/==(.+?)==/g, "$1");

const PROJECT_CAPABILITIES: Record<string, Capability[]> = {
  dilly: ["product", "engineering", "design", "education"],
  sage: ["engineering", "product"],
  "leaselogic-ai": ["data-science", "engineering"],
  "wine-and-shine": ["engineering", "growth"],
  "learning-hub": ["education", "engineering"],
  "n-plus-1-talent": ["engineering", "growth"],
  "erickson-flooring": ["design", "growth"],
  "nomi-bar": ["design", "engineering"],
  "mu-epsilon-delta": ["engineering", "design"],
  "taken-time-to-design": ["design"],
  "utampa-akpsi": ["engineering", "leadership"],
  "kochhar-foundation-site": ["growth", "education"],
};

function projectEntries(): Entry[] {
  const items = [...software, ...websites];
  const out: Entry[] = [
    {
      id: "project:dilly",
      type: "project",
      title: "Dilly",
      kind: "Kids' AI literacy app",
      summary: `Dilly ${dilly.lead}`,
      href: "/#dilly",
      date: "2026",
      dateLabel: "2026",
      skills: dilly.skills,
      capabilities: PROJECT_CAPABILITIES.dilly,
      url: dilly.url,
      status: "published",
    },
  ];
  for (const c of caseStudies) {
    out.push({
      id: `project:${c.slug}`,
      type: "project",
      title: c.name,
      kind: c.kind,
      summary: plain(c.summary),
      href: `/work/${c.slug}`,
      date: c.year,
      dateLabel: c.year,
      skills: c.stack,
      capabilities: PROJECT_CAPABILITIES[c.slug] ?? ["engineering"],
      url: c.url,
      status: "published",
    });
  }
  const hub = items.find((i) => i.name === "Kochhar Foundation Learning Hub");
  if (hub)
    out.push({
      id: "project:learning-hub",
      type: "project",
      title: hub.name,
      kind: hub.kind,
      summary: hub.blurb,
      href: "/stories/kochhar-foundation-learning-hub",
      date: hub.year,
      dateLabel: hub.year,
      skills: hub.skills,
      capabilities: PROJECT_CAPABILITIES["learning-hub"],
      status: "published",
    });
  const site = items.find((i) => i.name === "Kochhar Foundation");
  if (site)
    out.push({
      id: "project:kochhar-foundation-site",
      type: "project",
      title: "Kochhar Foundation website",
      kind: site.kind,
      summary: site.blurb,
      href: "/experience/kochhar-foundation",
      date: site.year,
      dateLabel: site.year,
      skills: site.skills,
      capabilities: PROJECT_CAPABILITIES["kochhar-foundation-site"],
      status: "published",
    });
  return out;
}

function buildEntries(): Entry[] {
  const R = STRESS_RESEARCH;
  return [
    ...projectEntries(),
    {
      id: "research:stress-detection",
      type: "research",
      title: "Decoding stress from wearable sensor data",
      kind: "Undergraduate research",
      summary: R.description,
      href: R.path,
      date: "2026-12",
      dateLabel: "Fall 2026",
      skills: ["machineLearning", "xgboost"],
      capabilities: ["data-science"],
      status: "published",
    },
    ...articles.map<Entry>((a) => ({
      id: `story:${a.slug}`,
      type: "story",
      title: a.title,
      kind: a.tag,
      summary: a.description,
      href: `/stories/${a.slug}`,
      date: a.date,
      dateLabel: new Date(`${a.date}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }),
      skills: [],
      capabilities: a.tag === "Dilly" ? ["product", "education"] : ["education", "leadership"],
      status: "published",
    })),
    ...experiences.map<Entry>((e) => ({
      id: `experience:${e.slug}`,
      type: "experience",
      title: `${e.title}, ${e.org}`,
      kind: e.org,
      summary: e.summary,
      href: `/experience/${e.slug}`,
      date: e.start,
      dateLabel: formatRange(e.start, e.end),
      skills: [],
      capabilities: e.capabilities,
      url: e.url,
      status: "published",
    })),
    ...presentations.map<Entry>((p) => ({
      id: `presentation:${p.slug}`,
      type: "presentation",
      title: p.title,
      kind: `${p.kind} · ${p.host}`,
      summary: p.summary,
      href: `/presentations/${p.slug}`,
      date: p.date,
      dateLabel: p.when ?? formatMonth(p.date),
      skills: [],
      capabilities: p.related.some((r) => r.startsWith("research"))
        ? ["data-science", "education"]
        : p.kind === "Pitch"
          ? ["product", "leadership"]
          : ["education", "leadership"],
      status: "published",
    })),
  ];
}

const ALL = buildEntries().map((e) => {
  if (IMAGES[e.id]) return { ...e, image: IMAGES[e.id] };
  if (e.type === "story") {
    const a = articles.find((x) => `story:${x.slug}` === e.id);
    if (a?.cover.kind === "photo") return { ...e, image: { src: a.cover.src, alt: a.cover.alt } };
    if (a?.cover.kind === "dilly") return { ...e, image: IMAGES["project:dilly"] };
  }
  return e;
});
/** Published entries only. Drafts never appear in lists, backlinks or collections. */
export const entries = ALL.filter((e) => e.status === "published");
const byId = new Map(entries.map((e) => [e.id, e]));
// Only real pages, not homepage anchors like /#dilly.
const byHref = new Map(entries.filter((e) => e.href.startsWith("/") && !e.href.includes("#")).map((e) => [e.href, e]));

export function getEntry(id: string) {
  return byId.get(id);
}
export function entryByHref(href: string) {
  return byHref.get(href.replace(/[?#].*$/, ""));
}

// ---------- Relationships ----------

export type Relation = { source: string; target: string; type: "mentions" | "related"; context?: string };

/** Internal links written inside story text: [text](/path). These are explicit mentions. */
const INLINE_LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

function buildRelations(): Relation[] {
  const rel: Relation[] = [];
  for (const a of articles) {
    for (const block of a.body) {
      for (const m of block.matchAll(INLINE_LINK)) {
        const target = entryByHref(m[2]);
        if (target) rel.push({ source: `story:${a.slug}`, target: target.id, type: "mentions", context: m[1] });
      }
    }
  }
  for (const e of experiences) for (const t of e.related) rel.push({ source: `experience:${e.slug}`, target: t, type: "related" });
  for (const p of presentations) for (const t of p.related) rel.push({ source: `presentation:${p.slug}`, target: t, type: "related" });
  return rel;
}

export const relations = buildRelations();

/** Where this entry is mentioned in published writing, newest first, no duplicates. */
export function mentionsOf(id: string): Entry[] {
  return uniq(relations.filter((r) => r.target === id && r.type === "mentions").map((r) => r.source));
}

/** Records explicitly connected to this one, in either direction (not mentions). */
export function relatedTo(id: string): Entry[] {
  const ids = relations
    .filter((r) => r.type === "related" && (r.source === id || r.target === id))
    .map((r) => (r.source === id ? r.target : r.source));
  const mentioned = new Set(mentionsOf(id).map((e) => e.id));
  return uniq(ids).filter((e) => !mentioned.has(e.id));
}

function uniq(ids: string[]): Entry[] {
  const seen = new Set<string>();
  return ids
    .filter((i) => (seen.has(i) ? false : (seen.add(i), true)))
    .map((i) => byId.get(i))
    .filter((e): e is Entry => !!e)
    .sort((a, b) => b.date.localeCompare(a.date));
}

// ---------- Skills ----------

export type SkillUse = { entry: Entry; how?: string };

/** Every published piece of work that used a skill, with how it was used. */
export function usesOfSkill(k: SkillKey): SkillUse[] {
  return entries
    .filter((e) => e.skills.includes(k))
    .map((e) => ({ entry: e, how: SKILL_USES[e.id]?.[k] }))
    .sort((a, b) => Number(!!b.how) - Number(!!a.how) || b.entry.date.localeCompare(a.entry.date));
}

export function skillHref(k: SkillKey) {
  return `/skills/${skillSlug(k)}`;
}

/** Skills with at least one published use. A skill never appears without evidence. */
export function usedSkills(): SkillKey[] {
  return (Object.keys(SKILLS) as SkillKey[]).filter((k) => usesOfSkill(k).length > 0);
}

// ---------- Collections ----------

export type Collection = { slug: string; title: string; intro: string; items: string[] };

export const collections: Collection[] = [
  {
    slug: "machine-learning",
    title: "Machine learning",
    intro: "Models I've built and studied, from lease prediction at an internship to stress detection research.",
    items: ["research:stress-detection", "presentation:decoding-stress-poster", "project:leaselogic-ai", "experience:kvr-properties", "experience:utampa-data-science-ai-club"],
  },
  {
    slug: "education",
    title: "Education",
    intro: "Getting technology into kids' hands, then teaching them to use it well.",
    items: [
      "project:dilly",
      "story:why-i-built-dilly",
      "presentation:harrington-pitch-2026",
      "experience:kochhar-foundation",
      "story:kochhar-foundation-computers-rural-india",
      "project:learning-hub",
      "presentation:math-club-workshops",
      "presentation:data-science-ai-club-sessions",
    ],
  },
  {
    slug: "leadership",
    title: "Leadership",
    intro: "Organizations I founded, run or help lead.",
    items: [
      "experience:dilly",
      "experience:kochhar-foundation",
      "experience:utampa-data-science-ai-club",
      "experience:utampa-mathematics-club",
      "experience:alpha-kappa-psi",
      "experience:mu-epsilon-delta",
    ],
  },
  {
    slug: "business",
    title: "Building for businesses",
    intro: "Software and websites I designed and built for clients.",
    items: [
      "project:sage",
      "project:wine-and-shine",
      "project:n-plus-1-talent",
      "project:erickson-flooring",
      "project:nomi-bar",
      "project:taken-time-to-design",
    ],
  },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}
/** A collection's items as live entries, skipping anything unpublished. */
export function collectionEntries(c: Collection) {
  return c.items.map((i) => byId.get(i)).filter((e): e is Entry => !!e);
}

// ---------- Validation ----------

/** Routes that exist outside the graph, for checking inline links. */
const STATIC_ROUTES = ["/", "/about", "/stories", "/projects", "/skills", "/experience", "/resume", "/presentations", "/collections"];

export function validateGraph() {
  const errors: string[] = [];
  const ids = new Set(ALL.map((e) => e.id));
  if (ids.size !== ALL.length) errors.push("Duplicate content IDs");
  for (const r of relations) {
    if (!ids.has(r.target)) errors.push(`${r.source} points to missing ${r.target}`);
  }
  for (const a of articles)
    for (const block of a.body)
      for (const m of block.matchAll(INLINE_LINK)) {
        const path = m[2].replace(/[?#].*$/, "");
        if (!byHref.has(path) && !STATIC_ROUTES.includes(path) && !path.startsWith("/skills/") && !path.startsWith("/collections/"))
          errors.push(`story:${a.slug} links to unknown page ${m[2]}`);
      }
  for (const [id, uses] of Object.entries(SKILL_USES)) {
    const e = ALL.find((x) => x.id === id);
    if (!e) errors.push(`Skill uses for missing ${id}`);
    else for (const k of Object.keys(uses) as SkillKey[]) if (!e.skills.includes(k)) errors.push(`${id} explains ${k} but doesn't list it`);
  }
  for (const c of collections) for (const i of c.items) if (!ids.has(i)) errors.push(`Collection ${c.slug} has missing ${i}`);
  for (const h of honors) if (!ids.has(h.related)) errors.push(`Honor "${h.title}" points to missing ${h.related}`);
  for (const e of ALL) if (e.image && !existsSync(path.join(process.cwd(), "public", e.image.src))) errors.push(`${e.id} image missing: ${e.image.src}`);
  if (errors.length) throw new Error(`Content graph is broken:\n- ${errors.join("\n- ")}`);
  return true;
}

validateGraph();

export { sortedArticles };

/** A short fingerprint of a page's text, so saved reading positions know when it changed. */
export function revisionOf(text: string) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

/** "What we found" -> "what-we-found", for heading anchors. */
export function anchorId(text: string) {
  return text.toLowerCase().replace(/&apos;|'/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
