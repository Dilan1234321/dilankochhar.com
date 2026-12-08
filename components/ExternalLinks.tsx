import LinkLogo from "@/components/LinkLogo";
import data from "@/lib/externalLinks.json";

type Link = { label: string; url: string; about: string; entity?: string; logo?: string };
const groups = data.groups as { title: string; links: Link[] }[];

/** The full directory of outside profiles and sources, grouped. */
export default function ExternalLinks() {
  return (
    <div className="space-y-8">
      {groups.map((g) => (
        <div key={g.title}>
          <h3 className="text-sm font-medium text-muted">{g.title}</h3>
          <ul className="mt-3 flex flex-wrap gap-2 text-[13px]">
            {g.links.map((l) => (
              <li key={l.url}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${l.label} (${l.about}, opens in a new tab)`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-[#FAFAFA] py-1.5 pl-2 pr-3 text-ink transition-colors hover:border-accent"
                >
                  <LinkLogo logo={l.logo} label={l.label} />
                  {l.label} <span aria-hidden className="text-muted">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="text-xs text-muted">Links last checked {data.checked}.</p>
    </div>
  );
}

/** Outside links tied to one piece of content, e.g. the Hearst write-up on the foundation page. */
export function linksFor(entity: string): Link[] {
  return groups.flatMap((g) => g.links).filter((l) => l.entity === entity);
}
