import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import CompanyIdentity from "@/components/CompanyIdentity";
import { COMPANY, CONTACT_EMAIL, LEGAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy — ENYX",
  description: "What data ENYX processes, why, who it is shared with, and the rights you have over it.",
};

const mail = `mailto:${CONTACT_EMAIL}`;

/**
 * Privacy Policy. Obsah je postavený na tom, čo appka reálne robí
 * (Supabase, Sentry, RevenueCat, Apple/Google Sign-In, Expo/EAS, GitHub
 * pre knižnicu cvikov, lokálne SQLite + AsyncStorage, lokálne notifikácie).
 * Pri pridaní akejkoľvek novej služby alebo dátového typu treba upraviť
 * sekcie 3, 4 a 5 — inak dokument prestane sedieť na realitu.
 */
export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated={LEGAL.updated}>
      <p>
        This Privacy Policy explains what personal data the ENYX mobile application (the
        &ldquo;App&rdquo;) and the website at enyx.store (the &ldquo;Site&rdquo;) process, why we
        process it, who it is shared with, and what rights you have. It is written to meet our
        obligations under Regulation (EU) 2016/679 (&ldquo;GDPR&rdquo;) and Slovak data protection
        law.
      </p>

      <h2>1. Who is responsible for your data</h2>
      <p>
        The data controller is {COMPANY.name}, the provider of ENYX. You can reach us about anything
        in this policy — including any request to exercise your rights — at{" "}
        <a href={mail}>{CONTACT_EMAIL}</a>.
      </p>
      <CompanyIdentity />
      <p>
        We have not appointed a Data Protection Officer, because we are not required to. Your
        requests are handled by us directly at the address above.
      </p>

      <h2>2. The short version</h2>
      <p>
        We only process what the App needs in order to work. In particular, and to be explicit about
        the things people usually worry about:
      </p>
      <ul>
        <li>We do not sell, rent or trade your personal data, ever.</li>
        <li>We do not show advertising and we do not use advertising or tracking identifiers.</li>
        <li>We do not use analytics or behavioural profiling products in the App.</li>
        <li>The Site sets no cookies and runs no analytics.</li>
        <li>Your training data is yours; you can export it or delete your account at any time.</li>
      </ul>

      <h2>3. What we process</h2>
      <p>
        We process the following categories of data. Everything here is provided by you or generated
        by your own use of the App — we do not buy data or obtain it from data brokers.
      </p>

      <h3>3.1 Account data</h3>
      <p>
        Your email address and the display name you enter during onboarding. If you sign in with
        Apple or Google, we receive the email address and name released by that provider instead of a
        password. Passwords, where used, are stored only as salted hashes by our authentication
        provider and are never visible to us.
      </p>

      <h3>3.2 Training data</h3>
      <p>
        The content you create in the App: exercises and custom categories, workout plans, logged
        sessions with their sets, weights, repetitions, dates and notes, recorded workout durations,
        and body weight entries with their dates and notes.
      </p>

      <h3>3.3 App settings</h3>
      <p>
        Preferences that need to follow you between devices: unit (kg or lbs), theme, rest timer
        lengths and behaviour, set prefill preferences, weight goal, notification preference,
        category order, and the date your free trial started.
      </p>

      <h3>3.4 Purchase data</h3>
      <p>
        If you buy a subscription or the lifetime licence, our billing provider records the purchase,
        its status and its renewal or expiry date, linked to your account identifier and email
        address. Card and payment details are handled entirely by Apple or Google and never reach us
        — we never see your card number.
      </p>

      <h3>3.5 Diagnostic data</h3>
      <p>
        When the App crashes or hits an unexpected error, a report is generated containing the error
        itself, a stack trace, the app version, and technical details of the device and operating
        system. These reports may include your IP address, which our diagnostics provider processes
        as part of delivering the report.
      </p>

      <h3>3.6 Data stored only on your device</h3>
      <p>
        The App is offline-first: your training data, settings and any unfinished session drafts are
        written to a local database on your device first, and synchronised afterwards. Data held only
        on your device is under your control and is removed when you uninstall the App.
      </p>

      <h3>3.7 Camera and photo library</h3>
      <p>
        The App declares camera and photo library permissions for an equipment-scanning feature that
        is currently disabled. While it is disabled, no image is captured, uploaded or processed, and
        the App does not access your photos. If we re-enable the feature, we will update this policy
        before it ships and explain exactly what happens to the images.
      </p>

      <h2>4. Why we process it, and on what legal basis</h2>
      <div className="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Purpose</th>
              <th>Data used</th>
              <th>Legal basis (GDPR Art. 6)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Create and authenticate your account</td>
              <td>Account data</td>
              <td>Performance of a contract, Art. 6(1)(b)</td>
            </tr>
            <tr>
              <td>Store your training data and sync it across your devices</td>
              <td>Training data, settings</td>
              <td>Performance of a contract, Art. 6(1)(b)</td>
            </tr>
            <tr>
              <td>Run the free trial and check whether you have an active plan</td>
              <td>Account data, purchase data, trial start date</td>
              <td>Performance of a contract, Art. 6(1)(b)</td>
            </tr>
            <tr>
              <td>Process purchases, renewals and restores</td>
              <td>Purchase data</td>
              <td>Performance of a contract, Art. 6(1)(b)</td>
            </tr>
            <tr>
              <td>Keep the App stable and fix crashes</td>
              <td>Diagnostic data</td>
              <td>Legitimate interests, Art. 6(1)(f)</td>
            </tr>
            <tr>
              <td>Answer your support messages</td>
              <td>Your email and what you write to us</td>
              <td>Legitimate interests, Art. 6(1)(f)</td>
            </tr>
            <tr>
              <td>Meet accounting, tax and legal obligations</td>
              <td>Transaction records</td>
              <td>Legal obligation, Art. 6(1)(c)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Where we rely on legitimate interests, our interest is in providing a working, stable product
        and in answering the people who write to us. We have considered your interests and rights and
        consider this processing to be within your reasonable expectations. You may object at any
        time — see section 8.
      </p>

      <div className="note">
        <p>
          <strong>Health data.</strong> Body weight and training logs are recorded because you type
          them in, and we use them only to display them back to you. We do not use them to infer
          anything about your health, we do not derive health metrics from them, and we do not share
          them with anyone for any health-related purpose.
        </p>
      </div>

      <h2>5. Who your data is shared with</h2>
      <p>
        We do not sell or trade your data. We use the following providers, who process data on our
        instructions as processors (or, for the app stores, as independent controllers of the payment
        relationship):
      </p>
      <div className="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Provider</th>
              <th>What it does</th>
              <th>What it receives</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Supabase</td>
              <td>Database and authentication</td>
              <td>Account data, training data, settings</td>
            </tr>
            <tr>
              <td>RevenueCat</td>
              <td>Subscription management</td>
              <td>Account identifier, email, purchase status</td>
            </tr>
            <tr>
              <td>Apple / Google</td>
              <td>App distribution, sign-in, payments</td>
              <td>Purchase and billing data, sign-in identity</td>
            </tr>
            <tr>
              <td>Sentry</td>
              <td>Crash and error reporting</td>
              <td>Diagnostic data, IP address</td>
            </tr>
            <tr>
              <td>Expo (EAS)</td>
              <td>App builds and over-the-air updates</td>
              <td>Technical request data when checking for updates</td>
            </tr>
            <tr>
              <td>GitHub</td>
              <td>Hosts the public exercise library images the App downloads</td>
              <td>Your IP address, when those images are fetched</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        We may also disclose data where we are legally required to — for example to comply with a
        court order — or to establish, exercise or defend legal claims. If ENYX is ever sold or
        merged, your data may transfer to the acquirer, and we will tell you before that happens and
        before any change to this policy takes effect.
      </p>

      <h2>6. Where your data is stored and transfers outside the EU</h2>
      <p>
        Your account and training data are stored in the European Union. Some of the providers listed
        above are established outside the European Economic Area, principally in the United States.
        Where data is transferred outside the EEA, that transfer is covered by the European
        Commission&apos;s Standard Contractual Clauses or another transfer mechanism permitted under
        Chapter V of the GDPR. You can ask us for details of the safeguards that apply.
      </p>

      <h2>7. How long we keep it</h2>
      <ul>
        <li>
          <strong>Account and training data:</strong> for as long as your account exists. If you
          delete your account, this data is deleted from our systems without undue delay, and in any
          case within 30 days, except where we must keep something longer by law.
        </li>
        <li>
          <strong>Purchase and transaction records:</strong> for as long as required by accounting and
          tax law, which in Slovakia is generally up to ten years.
        </li>
        <li>
          <strong>Diagnostic data:</strong> retained by our diagnostics provider on a rolling window
          of up to 90 days and then deleted.
        </li>
        <li>
          <strong>Support correspondence:</strong> up to three years after the matter is closed, so we
          can handle follow-ups and any dispute.
        </li>
        <li>
          <strong>Data on your device:</strong> until you delete it in the App or uninstall the App.
        </li>
      </ul>

      <h2>8. Your rights</h2>
      <p>Under the GDPR you have the right to:</p>
      <ul>
        <li>access the personal data we hold about you, and receive a copy of it;</li>
        <li>have inaccurate data corrected;</li>
        <li>have your data erased — you can do this yourself in Settings, or ask us;</li>
        <li>restrict processing in certain circumstances;</li>
        <li>
          data portability — the App has a one-tap export that gives you your training data in a
          machine-readable file, and you can also ask us for it;
        </li>
        <li>
          object to processing based on our legitimate interests, including the diagnostic reporting
          described above;
        </li>
        <li>withdraw any consent you have given, without affecting processing already carried out.</li>
      </ul>
      <p>
        To exercise any of these, write to <a href={mail}>{CONTACT_EMAIL}</a>. We will respond within
        one month. Exercising your rights is free; we may charge a reasonable fee only for manifestly
        unfounded or excessive repeat requests, as the GDPR allows.
      </p>
      <p>
        If you think we have handled your data badly, please tell us first — we would rather fix it.
        You also have the right to lodge a complaint with a supervisory authority, in particular the
        Office for Personal Data Protection of the Slovak Republic (Úrad na ochranu osobných údajov
        Slovenskej republiky, Hraničná 12, 820 07 Bratislava,{" "}
        <a href="https://dataprotection.gov.sk" target="_blank" rel="noreferrer">
          dataprotection.gov.sk
        </a>
        ), or with the authority in your country of residence.
      </p>

      <h2>9. Automated decision-making</h2>
      <p>
        We do not carry out automated decision-making or profiling that produces legal effects
        concerning you or similarly significantly affects you. Personal records, estimated one-rep
        maxima and similar figures shown in the App are simple arithmetic on the numbers you entered,
        displayed only to you.
      </p>

      <h2>10. Security</h2>
      <p>
        Data is encrypted in transit using TLS and encrypted at rest by our hosting provider. Access
        to production data is limited to those who need it, database access is restricted per user by
        row-level security rules, and we require multi-factor authentication on the administrative
        accounts that can reach it. No system is perfectly secure; if a breach occurs that is likely
        to result in a high risk to your rights and freedoms, we will notify you and the supervisory
        authority as the GDPR requires.
      </p>

      <h2>11. Children</h2>
      <p>
        ENYX is not directed at children. You must be at least 16 years old to create an account, or
        the minimum age of digital consent in your country if that is lower and a holder of parental
        responsibility consents. We do not knowingly collect data from children below that age. If
        you believe a child has given us data, contact us and we will delete it.
      </p>

      <h2>12. Notifications and device features</h2>
      <p>
        Rest timer alerts are scheduled locally on your device. The App does not register for push
        notifications and we do not operate a push notification service, so no notification tokens are
        collected and we cannot send you messages remotely. You can turn the alerts off in Settings.
      </p>

      <h2>13. This website</h2>
      <p>
        The Site sets no cookies, embeds no third-party scripts, runs no analytics and does not
        fingerprint visitors. Our hosting provider processes standard server request data, including
        IP addresses, for the purpose of delivering the Site and protecting it from abuse.
      </p>

      <h2>14. Changes to this policy</h2>
      <p>
        We may update this policy as the App changes. The date at the top always reflects the current
        version. If a change materially affects how we use your data, we will make it clear in the App
        before the change takes effect. Continuing to use ENYX after that point means the updated
        policy applies to you.
      </p>

      <h2>15. Contact</h2>
      <p>
        Questions, requests, or complaints about this policy go to <a href={mail}>{CONTACT_EMAIL}</a>.
        See also our <Link href="/terms">Terms of Service</Link>.
      </p>
    </LegalPage>
  );
}
