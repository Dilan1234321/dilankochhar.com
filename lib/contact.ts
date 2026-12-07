import { DILLY_EMAIL, EMAIL } from "./content";

/**
 * Where each kind of inquiry goes. Dilly business goes to the Dilly inbox; everything else
 * goes to Dilan with a subject tag so it can be filtered on arrival.
 */
export const INTENTS = [
  { key: "employment", label: "Hiring or internships", email: EMAIL, tag: "Hiring" },
  { key: "research", label: "Research", email: EMAIL, tag: "Research" },
  { key: "client", label: "A project for my business", email: EMAIL, tag: "Project" },
  { key: "speaking", label: "Speaking or workshops", email: EMAIL, tag: "Speaking" },
  { key: "dilly", label: "Dilly: press, schools, partnerships", email: DILLY_EMAIL, tag: "Dilly" },
  { key: "general", label: "Something else", email: EMAIL, tag: "Hello" },
] as const;

export type IntentKey = (typeof INTENTS)[number]["key"];

/** The page a visitor is writing about. Built on the server from the content graph. */
export type ContactContext = { title: string; url: string; intent: IntentKey };

export function intentOf(key: string) {
  return INTENTS.find((i) => i.key === key) ?? INTENTS[INTENTS.length - 1];
}

export function contextSubject(intent: IntentKey, title?: string) {
  const i = intentOf(intent);
  return title ? `[${i.tag}] ${title}` : `[${i.tag}] Hey Dilan, found you on dilankochhar.com`;
}

export function contextBody(ctx?: Pick<ContactContext, "title" | "url">) {
  return ctx ? `Hi Dilan,\n\nI'm writing about "${ctx.title}" (${ctx.url}).\n\n` : undefined;
}
