import Link from "next/link";
import { COMPANY } from "@/lib/company";

const LINKS = [
  { href: "/", label: "Rank Number 1" },
  { href: "/call-center", label: "Call Center" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border)] px-6 py-5 text-[12px] text-[var(--color-muted)]">
      <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="hover:text-[var(--color-fg)] transition-colors">
            {l.label}
          </Link>
        ))}
      </nav>
      <p className="mt-3 text-center leading-relaxed">
        {COMPANY.legalName} · {COMPANY.street}, {COMPANY.cityStateZip} ·{" "}
        <a href={`tel:${COMPANY.phoneHref}`} className="whitespace-nowrap hover:text-[var(--color-fg)]">
          {COMPANY.phoneDisplay}
        </a>
      </p>
    </footer>
  );
}
