import type { Metadata } from "next";
import { CompanyPage, ContactDetails, Section } from "@/components/CompanyPage";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Privacy Policy | Fourth Watch Technologies LLC",
  description: "How Fourth Watch Technologies LLC collects, uses, and protects your information, including text messaging information.",
  alternates: { canonical: `${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/privacy` },
};

export default function PrivacyPage() {
  return (
    <CompanyPage
      title="Privacy Policy"
      intro={
        <p>
          Last updated {COMPANY.policyDate}. This policy covers {COMPANY.legalName}, including our home services call
          center, our text messages, and the Rank Number 1 keyword tool on this website.
        </p>
      }
    >
      <Section title="Text messaging privacy" id="sms">
        <p>
          <strong>
            We do not sell, rent, or share mobile phone numbers, text messaging opt-in data, or consent with third parties
            or affiliates for their marketing or promotional purposes.
          </strong>{" "}
          Text messaging opt-in data and consent are excluded from every other kind of sharing described in this policy,
          except with the phone and messaging providers that deliver our texts.
        </p>
        <p>Reply STOP to any text to opt out, or HELP for help.</p>
      </Section>

      <Section title="What we collect">
        <ul>
          <li><strong>When you call or text us:</strong> your name, phone number, service address, job details, scheduling times, messages, and call records. Calls may be recorded.</li>
          <li><strong>When you work with us as a contractor:</strong> your contact details, the work you do, your availability, and your job history.</li>
          <li><strong>When you use the keyword tool:</strong> your email if you sign in, the keywords and web addresses you search, saved items, articles you create, and your plan. If you are not signed in, we use a random ID stored in your browser.</li>
          <li><strong>When you pay:</strong> Stripe processes your payment. We receive your email and payment status, not your full card number.</li>
          <li><strong>When you visit the website:</strong> usage and device information collected through Vercel Analytics and Google Ads tags, which may use cookies.</li>
        </ul>
      </Section>

      <Section title="How we use it">
        <p>
          We use this information to answer calls, set up jobs, coordinate times between clients and contractors, send invoices and payment links, run the
          keyword tool, process payments, measure our advertising, and meet legal obligations.
        </p>
      </Section>

      <Section title="Who we share it with">
        <ul>
          <li><strong>The client or contractor on your job.</strong> We pass along what is needed to do the work, such as a name, address, contact number, job details, and time. We do not pass along text messaging consent.</li>
          <li><strong>Service providers.</strong> Companies that help us with phone service, hosting, data storage, keyword data, AI processing, analytics, and payments.</li>
          <li><strong>When the law requires it,</strong> or to protect people&rsquo;s safety and rights.</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </Section>

      <Section title="Your choices">
        <p>
          You can ask to see, correct, or delete your information by emailing{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. We keep information for as long as we need it for the
          purposes above or to meet legal requirements. You can block cookies in your browser settings.
        </p>
      </Section>

      <Section title="Children">
        <p>Our services are for adults. We do not knowingly collect information from children under 13.</p>
      </Section>

      <Section title="Changes and contact">
        <p>If we change this policy, we will post the new version here with a new date.</p>
        <ContactDetails />
      </Section>
    </CompanyPage>
  );
}
