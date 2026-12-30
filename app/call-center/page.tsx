import type { Metadata } from "next";
import Link from "next/link";
import { CompanyPage, ContactDetails, Section } from "@/components/CompanyPage";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Home Services Call Center | Fourth Watch Technologies LLC",
  description:
    "Fourth Watch Technologies LLC runs an inbound call center for home services. We take the call, set up the job, and coordinate work times between clients and contractors.",
  openGraph: {
    type: "website",
    title: "Home Services Call Center | Fourth Watch Technologies LLC",
    description: "We take the call, set up the job, and coordinate work times between clients and contractors.",
  },
  alternates: { canonical: `${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/call-center` },
};

export default function CallCenterPage() {
  return (
    <CompanyPage
      title="An inbound call center for home services"
      intro={
        <p>
          {COMPANY.legalName} answers calls from people who need work done at home. We take down the job, find a
          contractor for it, and keep both sides up to date on when the work will happen.
        </p>
      }
    >
      <Section title="How it works">
        <ul>
          <li><strong>You call us.</strong> Tell us what you need done, where, and when you are available.</li>
          <li><strong>We set up the job.</strong> We match it with an independent contractor who does that kind of work.</li>
          <li><strong>We coordinate the time.</strong> We confirm the appointment with you and the contractor, and tell you both if it changes.</li>
          <li><strong>You pay us for the job.</strong> We can text or email you an invoice with a secure payment link.</li>
        </ul>
      </Section>

      <Section title="Text messages" id="text-messages">
        <p>
          Clients and contractors can choose to get texts from {COMPANY.legalName} about their jobs: appointment times,
          confirmations, arrival updates, schedule changes, and replies to questions. Clients may also get invoices,
          secure payment links, and payment confirmations for their job. We do not send marketing texts.
        </p>
        <p><strong>How you opt in.</strong> You can agree to texts in either of these ways:</p>
        <ul>
          <li><strong>Text us first.</strong> When you text one of our business numbers, we reply about your request.</li>
          <li>
            <strong>Agree on a call.</strong>{" "}We ask: &ldquo;Can Fourth Watch Technologies text you at this number about
            scheduling and payment for this job? Message frequency varies, and message and data rates may apply. You can reply STOP
            at any time to opt out, or HELP for help. Our terms and privacy policy are at fourthwatchtech.com.&rdquo; We
            only text you if you say yes.
          </li>
        </ul>
        <p>
          Texting is optional and is not required to get service. Your agreement covers text messages only.
        </p>
        <p>
          Message frequency varies by job. Message and data rates may apply. Reply <strong>STOP</strong> to opt out or{" "}
          <strong>HELP</strong> for help. See our <Link href="/privacy">Privacy Policy</Link> and{" "}
          <Link href="/terms">Terms &amp; Conditions</Link>.
        </p>
      </Section>

      <Section title="Contact us">
        <ContactDetails />
      </Section>
    </CompanyPage>
  );
}
