import type { ReactNode } from "react";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { COMPANY } from "@/lib/company";

export function CompanyPage({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between gap-4 border-b border-[var(--color-border)] px-6 py-4">
        <Link href="/call-center" className="text-[14px] font-semibold tracking-tight text-[var(--color-fg)]">
          Fourth Watch Technologies
        </Link>
        <a
          href={`tel:${COMPANY.phoneHref}`}
          className="whitespace-nowrap rounded-lg bg-[var(--color-accent)] px-3 py-1.5 text-[12px] font-medium text-white hover:bg-[var(--color-accent-hover)] transition-colors"
        >
          Call {COMPANY.phoneDisplay}
        </a>
      </header>
      <main className="flex-1 px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <h1 className="mb-4 text-[30px] font-semibold leading-tight tracking-tight text-[var(--color-fg)] sm:text-[38px]">
            {title}
          </h1>
          <div className="text-[15px] leading-relaxed text-[var(--color-muted)]">{intro}</div>
          {children}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function Section({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-10 scroll-mt-6">
      <h2 className="mb-3 text-[20px] font-semibold tracking-tight text-[var(--color-fg)]">{title}</h2>
      <div className="space-y-3 text-[15px] leading-relaxed text-[var(--color-muted)] [&_a]:text-[var(--color-accent)] [&_a]:underline [&_strong]:text-[var(--color-fg)] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export function ContactDetails() {
  return (
    <p>
      {COMPANY.legalName}
      <br />
      {COMPANY.street}, {COMPANY.cityStateZip}
      <br />
      Phone: <a href={`tel:${COMPANY.phoneHref}`}>{COMPANY.phoneDisplay}</a>
      <br />
      Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
    </p>
  );
}
