import ContentPage from "@/components/ContentPage";

export const metadata = {
  title: "Privacy Policy — VisaReady",
  description: "How VisaReady collects and uses your information.",
};

// TODO: replace with the full Privacy Policy (sent by Darian, 22 Oct).
// Until then this page describes, accurately, what the waitlist does today.
export default function PrivacyPage() {
  return (
    <ContentPage
      eyebrow="Privacy Policy"
      title={<>How we use <em>your information.</em></>}
      lede="A plain-English summary of what we collect while VisaReady is in waitlist mode. Our full Privacy Policy will replace this page."
      updated="22 December 2026"
    >
      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>When you join the waitlist:</strong> your name, email address, phone number (if you give it),
          nationality, the role you want and where you&apos;d like to work.
        </li>
        <li>
          <strong>When you confirm your email:</strong> the time, your IP address and browser type, to protect the
          waitlist from abuse and fake referrals.
        </li>
        <li>
          <strong>Sharing with employers:</strong> if you tick the box agreeing that we may share your profile and
          CV with employers, the date and time you agreed. If you later withdraw, the date and time you withdrew.
        </li>
        <li>
          <strong>Referrals:</strong> if you joined through a friend&apos;s link, we record who referred you.
        </li>
        <li>
          <strong>Which ad brought you:</strong> if you came to VisaReady from one of our ads, the link&apos;s
          tags (for example &ldquo;meta&rdquo;, the campaign and the ad&apos;s name) are saved with your sign-up.
        </li>
      </ul>
      <p>
        We don&apos;t store your name, email or phone number until you click the confirmation link in our email. If
        you never click it, those details are not saved. To count how many people sign up from each ad, we do keep
        an anonymous record that the form was sent: the date, your nationality, role and destination, the ad tags,
        and a scrambled code made from your email that can&apos;t be turned back into it. It only lets us count each
        person once.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To keep your place on the waitlist as a founding member.</li>
        <li>To email you about VisaReady, including your early-access link before launch.</li>
        <li>To send you emails relevant to your profession and destination.</li>
        <li>To count referrals made through your personal link.</li>
        <li>To share your profile with employers, but only if you have agreed (see below).</li>
      </ul>
      <p>
        We don&apos;t sell your information. Every email we send has an unsubscribe link, and you can unsubscribe at
        any time.
      </p>

      <h2>Sharing your profile with employers</h2>
      <p>
        We only share your profile with employers if you have ticked the box that says: &ldquo;I agree that
        VisaReady may share my profile and CV with employers hiring for visa-sponsored roles.&rdquo; The box is
        optional and starts unticked. If you don&apos;t tick it, we don&apos;t share your profile.
      </p>
      <p>
        If you agree, we may share your name, contact details, nationality, the role you want, where you&apos;d
        like to work and, if you give us one, your CV, with employers hiring for visa-sponsored roles. We
        don&apos;t ask for a CV when you join the waitlist.
      </p>
      <p>
        You can withdraw your agreement at any time on your <a href="/member">member page</a>, or by writing to{" "}
        <a href="mailto:support@visaready.co">support@visaready.co</a>. From then on we stop sharing your profile.
        We can&apos;t take back details an employer has already received.
      </p>

      <h2>Cookies and ads</h2>
      <p>
        We use a small cookie to keep you signed in to your member page. If you accept cookies when asked, we
        also use the Meta Pixel and TikTok Pixel to measure which of our ads bring people to VisaReady. If you
        decline, those pixels don&apos;t load. You can change your choice at any time using &ldquo;Cookie
        settings&rdquo; at the bottom of any page.
      </p>

      <h2>Who processes it for us</h2>
      <p>
        Our website host, our database provider and our email provider store and process your information on our
        behalf, only to run VisaReady.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete your information, or stop all emails, by writing to{" "}
        <a href="mailto:support@visaready.co">support@visaready.co</a>.
      </p>
    </ContentPage>
  );
}
