import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy — Centro Bar Valentine's Night",
  description: "How we collect, use and protect your information for the Valentine's matchmaking night.",
};

// TODO: have this reviewed by a lawyer and fill in the [bracketed] details before launch.
const CONTACT = "[contact email]";

export default function PrivacyPage() {
  return (
    <LegalPage
      label="Legal / Privacy"
      title={["Privacy", "policy."]}
      updated="[date]"
      intro={
        <p>
          This policy explains what information we collect when you book a ticket for the
          Valentine&apos;s matchmaking night at Centro Bar, why we collect it, and what choices you
          have.
        </p>
      }
      sections={[
        {
          heading: "Who we are",
          body: (
            <p>
              The event is run by [organizer legal name] (&ldquo;we&rdquo;, &ldquo;us&rdquo;) at
              Centro Bar, [address]. You can reach us at {CONTACT}.
            </p>
          ),
        },
        {
          heading: "What we collect",
          body: (
            <ul>
              <li>Booking details: your name, email address, phone number and age confirmation.</li>
              <li>Payment details, handled by our payment provider. We don&apos;t store card numbers.</li>
              <li>
                Questionnaire answers: your interests, hobbies and personality, used only to find your
                match.
              </li>
              <li>Basic site data, such as your browser type and pages visited.</li>
            </ul>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <ul>
              <li>To process your booking and send you event updates.</li>
              <li>To pair you with a compatible attendee and assign your code names.</li>
              <li>To check entry requirements at the door.</li>
              <li>To keep the event safe and respond to any issues reported on the night.</li>
            </ul>
          ),
        },
        {
          heading: "What your match sees",
          body: (
            <p>
              Your match only receives your code name. We never share your real name, contact details
              or questionnaire answers with other attendees. Whether you share anything further is up
              to you.
            </p>
          ),
        },
        {
          heading: "Sharing",
          body: (
            <p>
              We don&apos;t sell your data. We share it only with the providers that help us run the
              event (ticketing, payments and email), who may use it only on our behalf, or when the
              law requires it.
            </p>
          ),
        },
        {
          heading: "How long we keep it",
          body: (
            <p>
              We delete questionnaire answers and match assignments within [30] days after the event.
              Booking and payment records are kept as long as the law requires for accounting.
            </p>
          ),
        },
        {
          heading: "Your rights",
          body: (
            <p>
              You can ask to see, correct or delete your information, or withdraw from matching, by
              emailing {CONTACT}. Depending on where you live, you may also be able to complain to
              your local data protection authority.
            </p>
          ),
        },
        {
          heading: "Changes",
          body: (
            <p>
              If we change this policy, we&apos;ll update the date above and let ticket holders know
              about any significant changes by email.
            </p>
          ),
        },
      ]}
    />
  );
}
