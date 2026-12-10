import JoinForm from "@/components/join/join-form";

const BENEFITS = [
  "reduced-fee access to WVAS workshops",
  "email updates and information about events",
  "occasional trips",
  "our summer ‘en plein air’ programme",
  "WVAS newsletters",
  "private view invitations to the Spring and Autumn exhibitions at Stamford Arts Centre",
  "voting at the AGM",
];

export default function JoinPage() {
  return (
    <JoinForm
      intro={
        <>
          <header className="space-y-3">
            <h2 className="font-display text-3xl">Welland Valley Art Society Associate Member Application</h2>
            <p>By joining WVAS as an Associate Member you will benefit from:</p>
            <ul className="list-disc pl-6 space-y-1">
              {BENEFITS.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p>We encourage all members to join the committee for a period of their membership when vacancies arise.</p>
          </header>

          <section className="space-y-3">
            <h3 className="font-display text-xl">How to join</h3>
            <ol className="list-decimal pl-6 space-y-2">
              <li>Enter your details in the form below.</li>
              <li>
                Pay the <strong>£10 annual fee</strong> by bank transfer, using the bank details and your personal
                payment reference shown with the form. If you can&apos;t pay straight away, you can still apply and pay
                shortly afterwards.
              </li>
              <li>Submit the form.</li>
            </ol>
            <p>
              Your membership will be confirmed once your payment has arrived, when the Membership Secretary will send
              you a welcome email with your Associate membership details.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-display text-xl">Exhibitor Membership</h3>
            <p>
              Should you wish to apply to be an Exhibitor Member at a later date, the requirements and application form
              can be found on the WVAS website.
            </p>
          </section>

          <p className="text-sm italic text-base-content/70">
            We collect your personal data only to manage membership, communications, Society activities and promoting
            the Society. We never sell it or share it with anyone for marketing or commercial purposes, and we hold it
            securely in line with UK GDPR. You can ask to see, update or remove your data at any time by contacting the
            Membership Secretary: WVASMembersec@gmail.com
          </p>
        </>
      }
    />
  );
}
