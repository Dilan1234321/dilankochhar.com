import {
  siAnthropic,
  siAppstore,
  siCss,
  siDrizzle,
  siExpo,
  siFastapi,
  siFormspree,
  siFramer,
  siGithubactions,
  siGreenhouse,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siLucide,
  siMaplibre,
  siNextdotjs,
  siNumpy,
  siPandas,
  siPostgresql,
  siPython,
  siRadixui,
  siRailway,
  siReact,
  siScikitlearn,
  siShopify,
  siSentry,
  siStripe,
  siSwift,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siWordpress,
  siZod,
} from "simple-icons";

/** Stroke glyphs for skills that have no brand logo (24×24, drawn with currentColor). */
export const glyphs = {
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35",
  sparkles: "M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9zM19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z",
  target: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
  palette: "M12 3a9 9 0 1 0 0 18c1 0 1.5-.7 1.5-1.5 0-.9-.7-1.4-.7-2.2 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5c0-4.3-4-7.7-9-7.7zM7.5 11.5h.01M10.5 7.5h.01M15.5 8.5h.01",
  layout: "M4 4h16v16H4zM4 9h16M9 9v11",
  brain: "M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 0V7a3 3 0 0 0-3-3zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 0",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  motion: "M5 12h9M5 7h5M5 17h7M17 8l4 4-4 4",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7",
  bot: "M6 9h12v10H6zM12 5v4M9 13h.01M15 13h.01M9 16h6",
  lock: "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3",
  braces: "M8 4H7a2 2 0 0 0-2 2v4l-2 2 2 2v4a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v4l2 2-2 2v4a2 2 0 0 1-2 2h-1",
} as const;

type Brand = { path: string; hex: string };
export type Skill = { label: string } & ({ brand: Brand } | { glyph: keyof typeof glyphs });

const b = (label: string, icon: Brand): Skill => ({ label, brand: icon });
const g = (label: string, glyph: keyof typeof glyphs): Skill => ({ label, glyph });

export const SKILLS = {
  // Languages & frameworks
  html: b("HTML", siHtml5),
  css: b("CSS", siCss),
  js: b("JavaScript", siJavascript),
  ts: b("TypeScript", siTypescript),
  python: b("Python", siPython),
  swift: b("Swift", siSwift),
  next: b("Next.js", siNextdotjs),
  react: b("React", siReact),
  reactNative: b("React Native", siReact),
  expo: b("Expo", siExpo),
  tailwind: b("Tailwind CSS", siTailwindcss),
  framerMotion: b("Framer Motion", siFramer),
  radix: b("Radix UI", siRadixui),
  lucide: b("Lucide", siLucide),
  three: b("Three.js", siThreedotjs),
  maplibre: b("MapLibre", siMaplibre),
  wordpress: b("WordPress", siWordpress),
  shopify: b("Shopify", siShopify),
  liquid: g("Liquid themes", "braces"),
  // Backend, data & AI
  fastapi: b("FastAPI", siFastapi),
  postgres: b("PostgreSQL", siPostgresql),
  drizzle: b("Drizzle ORM", siDrizzle),
  zod: b("Zod", siZod),
  jwt: b("JWT auth", siJsonwebtokens),
  claude: b("Claude API", siAnthropic),
  aiSdk: b("Vercel AI SDK", siVercel),
  pandas: b("pandas", siPandas),
  numpy: b("NumPy", siNumpy),
  sklearn: b("scikit-learn", siScikitlearn),
  xgboost: g("XGBoost", "brain"),
  // Infra & services
  vercel: b("Vercel", siVercel),
  railway: b("Railway", siRailway),
  githubActions: b("GitHub Actions", siGithubactions),
  stripe: b("Stripe", siStripe),
  sentry: b("Sentry", siSentry),
  formspree: b("Formspree", siFormspree),
  web3forms: g("Web3Forms", "mail"),
  formsubmit: g("FormSubmit", "mail"),
  klaviyo: g("Klaviyo email flows", "mail"),
  greenhouse: b("Greenhouse API", siGreenhouse),
  appStore: b("App Store", siAppstore),
  // Craft
  productDesign: g("Product design", "layout"),
  learningDesign: g("Learning design", "book"),
  brandDesign: g("Brand design", "palette"),
  motionDesign: g("Motion design", "motion"),
  seo: g("SEO", "search"),
  programmaticSeo: g("Programmatic SEO", "search"),
  aeo: g("AEO / AI search", "sparkles"),
  structuredData: g("Structured data", "braces"),
  leadGen: g("Lead generation", "target"),
  wholesale: g("B2B wholesale portal", "lock"),
  ecommerce: g("E-commerce", "target"),
  automation: g("Outbound automation", "bot"),
  machineLearning: g("Machine learning", "brain"),
  fundraising: g("Fundraising", "heart"),
} satisfies Record<string, Skill>;

export type SkillKey = keyof typeof SKILLS;

/** Tools vs. capabilities: Python is a tool; machine learning is a capability. */
export type ToolCategory = "Languages & frontend" | "Backend & data" | "Data science & AI" | "Infrastructure" | "Business systems";
export type SkillKind = { kind: "tool"; category: ToolCategory } | { kind: "capability" };

const tool = (category: ToolCategory): SkillKind => ({ kind: "tool", category });
const capability: SkillKind = { kind: "capability" };

export const SKILL_KIND: Record<SkillKey, SkillKind> = {
  html: tool("Languages & frontend"), css: tool("Languages & frontend"), js: tool("Languages & frontend"),
  ts: tool("Languages & frontend"), python: tool("Data science & AI"), swift: tool("Languages & frontend"),
  next: tool("Languages & frontend"), react: tool("Languages & frontend"), reactNative: tool("Languages & frontend"),
  expo: tool("Languages & frontend"), tailwind: tool("Languages & frontend"), framerMotion: tool("Languages & frontend"),
  radix: tool("Languages & frontend"), lucide: tool("Languages & frontend"), three: tool("Languages & frontend"),
  maplibre: tool("Languages & frontend"), wordpress: tool("Business systems"), shopify: tool("Business systems"),
  liquid: tool("Business systems"),
  fastapi: tool("Backend & data"), postgres: tool("Backend & data"), drizzle: tool("Backend & data"), zod: tool("Backend & data"),
  jwt: tool("Backend & data"), claude: tool("Data science & AI"), aiSdk: tool("Data science & AI"),
  pandas: tool("Data science & AI"), numpy: tool("Data science & AI"), sklearn: tool("Data science & AI"), xgboost: tool("Data science & AI"),
  vercel: tool("Infrastructure"), railway: tool("Infrastructure"), githubActions: tool("Infrastructure"),
  stripe: tool("Business systems"), sentry: tool("Infrastructure"), formspree: tool("Business systems"),
  web3forms: tool("Business systems"), formsubmit: tool("Business systems"), klaviyo: tool("Business systems"),
  greenhouse: tool("Business systems"), appStore: tool("Infrastructure"),
  productDesign: capability, learningDesign: capability, brandDesign: capability, motionDesign: capability, seo: capability,
  programmaticSeo: capability, aeo: capability, structuredData: capability, leadGen: capability, wholesale: capability,
  ecommerce: capability, automation: capability, machineLearning: capability, fundraising: capability,
};

export const TOOL_CATEGORIES: ToolCategory[] = ["Languages & frontend", "Backend & data", "Data science & AI", "Infrastructure", "Business systems"];

/** URL slug for a skill page: /skills/<slug>. */
export function skillSlug(k: SkillKey) {
  return k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
}
export function skillFromSlug(slug: string): SkillKey | undefined {
  return (Object.keys(SKILLS) as SkillKey[]).find((k) => skillSlug(k) === slug);
}
