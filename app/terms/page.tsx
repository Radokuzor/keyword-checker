import type { Metadata } from "next";
import Link from "next/link";
import { CompanyPage, ContactDetails, Section } from "@/components/CompanyPage";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Terms & Conditions | Fourth Watch Technologies LLC",
  description: "Terms for Fourth Watch Technologies LLC services, including our text messaging program.",
  alternates: { canonical: `${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/terms` },
};

export default function TermsPage() {
  return (
    <CompanyPage
      title="Terms & Conditions"
      intro={
        <p>
          Last updated {COMPANY.policyDate}. These terms apply when you use services from {COMPANY.legalName}.
        </p>
      }
    >
      <Section title="Text messaging terms" id="sms">
        <ul>
          <li><strong>Program name:</strong> Fourth Watch Technologies Job Updates.</li>
          <li><strong>What you get:</strong> texts about appointment times, confirmations, arrival updates, schedule changes, and replies to your questions about a job. Clients may also get invoices, secure payment links, and payment confirmations. We do not send marketing texts.</li>
          <li><strong>How to opt in:</strong> text one of our business numbers first, or say yes when we ask on a call. Texting is optional and is not required to get service.</li>
          <li><strong>Frequency:</strong> message frequency varies by job.</li>
          <li><strong>Cost:</strong> message and data rates may apply.</li>
          <li><strong>To opt out:</strong> reply <strong>STOP</strong> at any time. We may send one text confirming you are opted out.</li>
          <li><strong>For help:</strong> reply <strong>HELP</strong>, call <a href={`tel:${COMPANY.phoneHref}`}>{COMPANY.phoneDisplay}</a>, or email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</li>
          <li><strong>Delivery:</strong> carriers are not liable for delayed or undelivered messages.</li>
          <li><strong>Privacy:</strong> see our <Link href="/privacy">Privacy Policy</Link>.</li>
        </ul>
      </Section>

      <Section title="Home services call center">
        <p>
          We take calls, set up jobs, and coordinate times between clients and independent contractors. Appointment times
          are estimates and can change. Clients pay us for their job, and payments are processed by Stripe. We will never
          ask you to text us a card number. Please give us accurate contact, address, and job information.
        </p>
      </Section>

      <Section title="Rank Number 1 keyword tool">
        <p>
          Keyword data, rankings advice, and AI-generated content are estimates and may contain errors. We do not guarantee
          search rankings. The price and billing terms for a paid plan are shown at checkout. For billing questions or to
          cancel a plan, email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
        </p>
      </Section>

      <Section title="Acceptable use">
        <p>Do not use our services to break the law, disrupt our systems, or send us false job requests.</p>
      </Section>

      <Section title="Governing law and changes">
        <p>
          Texas law governs these terms. If we change them, we will post the new version here with a new date.
        </p>
      </Section>

      <Section title="Contact us">
        <ContactDetails />
      </Section>
    </CompanyPage>
  );
}
