import MobileMenu, { type MenuLink } from "@/components/MobileMenu";

const SECTIONS = [
  { hash: "software", label: "Work" },
  { hash: "services", label: "Services" },
  { hash: "about", label: "About" },
];

/**
 * The site navbar, shared by every page. On the home page the section links scroll in
 * place (`#work`); elsewhere they go back to the home page section (`/#work`).
 */
export default function SiteHeader({ home = false, className = "" }: { home?: boolean; className?: string }) {
  const prefix = home ? "#" : "/#";
  const links: MenuLink[] = [
    ...SECTIONS.map((s) => ({ href: `${prefix}${s.hash}`, label: s.label })),
    { href: "/stories", label: "Stories" },
    { href: "/research/stress-detection", label: "Research" },
    { href: `${prefix}contact`, label: "Contact" },
    { href: "/resume.pdf", label: "Résumé", newTab: true },
  ];
  return (
    <header className={`flex items-center justify-between gap-4 py-8 ${className}`}>
      <a href="/" className="font-medium tracking-tight">Dilan Kochhar</a>
      <nav className="hidden sm:flex gap-3 sm:gap-6 text-[13px] sm:text-sm text-soft">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            {...(link.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="hover:text-ink transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>
      <MobileMenu siteName="Dilan Kochhar" links={links} />
    </header>
  );
}
