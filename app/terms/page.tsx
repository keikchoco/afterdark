import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions — Centro Bar Valentine's Night",
  description: "The terms that apply when you book a ticket for the Valentine's matchmaking night.",
};

// TODO: have this reviewed by a lawyer and fill in the [bracketed] details before launch.
const CONTACT = "[contact email]";

export default function TermsPage() {
  return (
    <LegalPage
      label="Legal / Terms"
      title={["Terms &", "conditions."]}
      updated="[date]"
      intro={
        <p>
          These terms apply when you book a ticket for the Valentine&apos;s matchmaking night at
          Centro Bar. By booking, you agree to them.
        </p>
      }
      sections={[
        {
          heading: "Eligibility",
          body: (
            <p>
              You must be at least [legal drinking age] and bring valid photo ID. Entry requirements
              will be confirmed before the event. We may refuse entry if they aren&apos;t met, and no
              refund is due in that case.
            </p>
          ),
        },
        {
          heading: "Tickets",
          body: (
            <ul>
              <li>One ticket admits one person and includes one curated match.</li>
              <li>Tickets are personal and can&apos;t be resold or transferred without our agreement.</li>
              <li>Price, date and time will be announced before tickets go on sale.</li>
            </ul>
          ),
        },
        {
          heading: "Refunds",
          body: (
            <p>
              Tickets are non-refundable unless we cancel or move the event, in which case you can
              ask for a full refund. [Adjust to your refund policy.]
            </p>
          ),
        },
        {
          heading: "Matching",
          body: (
            <p>
              We pair attendees using questionnaire answers, but we can&apos;t promise any particular
              outcome, or that your match will attend. If your match doesn&apos;t show, ask the event
              team on the night.
            </p>
          ),
        },
        {
          heading: "Unlimited tower drinks",
          body: (
            <p>
              Drinks are served responsibly and only to guests of legal drinking age. Bar staff may
              refuse service to anyone who appears intoxicated.
            </p>
          ),
        },
        {
          heading: "Conduct",
          body: (
            <p>
              Treat everyone with respect. A code name is an invitation to say hello, not an
              obligation to talk. Harassment, or ignoring someone&apos;s &ldquo;no&rdquo;, means removal
              from the venue without a refund. Centro Bar&apos;s house rules also apply.
            </p>
          ),
        },
        {
          heading: "Photos",
          body: (
            <p>
              We may take photos at the event for promotion. Tell the event team if you don&apos;t
              want to appear in them.
            </p>
          ),
        },
        {
          heading: "Liability",
          body: (
            <p>
              We&apos;re not responsible for lost belongings or for anything that happens between
              attendees after the event. Nothing in these terms limits any rights you have under
              consumer law.
            </p>
          ),
        },
        {
          heading: "Privacy",
          body: (
            <p>
              How we handle your information is covered in our <Link href="/privacy">privacy policy</Link>.
            </p>
          ),
        },
        {
          heading: "Contact",
          body: <p>Questions about these terms? Email {CONTACT}.</p>,
        },
      ]}
    />
  );
}
