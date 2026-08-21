import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import CompanyIdentity from "@/components/CompanyIdentity";
import { COMPANY, CONTACT_EMAIL, LEGAL, PRICING } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service — ENYX",
  description: "The agreement between you and ENYX: subscriptions, your data, health disclaimer and liability.",
};

const mail = `mailto:${CONTACT_EMAIL}`;
const [monthly, yearly, lifetime] = PRICING.plans;

/**
 * Terms of Service / EULA. Okrem bežných podmienok obsahuje aj to, čo pri
 * odberoch vyžaduje Apple (Guideline 3.1.2: cena, obnovovanie, zrušenie,
 * dĺžka trialu) a doložky o Apple ako oprávnenom treťom subjekte — presne
 * to, čo chýbalo pri rejecte 17. 7. 2026.
 * Sekcie 5 a 6 treba upraviť pri každej zmene cenníka alebo modelu predaja.
 */
export default function Terms() {
  return (
    <LegalPage title="Terms of Service" updated={LEGAL.updated}>
      <p>
        These Terms of Service (the &ldquo;Terms&rdquo;) are the agreement between you and{" "}
        {COMPANY.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) for the use of the ENYX mobile
        application (the &ldquo;App&rdquo;) and the website at enyx.store. Please read them — they
        cover what you are paying for, what happens to your data, and the limits of what we are
        responsible for.
      </p>
      <CompanyIdentity />

      <h2>1. Accepting these Terms</h2>
      <p>
        By downloading, creating an account in, or using the App, you agree to these Terms and to our{" "}
        <Link href="/privacy">Privacy Policy</Link>. If you do not agree, do not use the App. If you
        are using ENYX on behalf of an organisation, you confirm you are authorised to bind it.
      </p>

      <h2>2. Who may use ENYX</h2>
      <p>
        You must be at least 16 years old, or the minimum age of digital consent in your country if
        that is lower and a parent or guardian agrees on your behalf. You must be able to enter into a
        binding contract and must not be barred from doing so under applicable law.
      </p>

      <h2>3. Your account</h2>
      <p>
        An account is required, because it is what carries your data between devices and what your
        subscription is attached to. You are responsible for keeping your credentials confidential and
        for activity that happens under your account. Tell us at <a href={mail}>{CONTACT_EMAIL}</a> as
        soon as you suspect unauthorised use. You may delete your account at any time in Settings;
        deletion removes your data as described in the Privacy Policy and does not by itself cancel a
        subscription bought through an app store (see section 5.4).
      </p>

      <h2>4. Free trial</h2>
      <p>
        New accounts get a free trial of {PRICING.trialDays} days with the full App unlocked. The
        trial requires no payment method and does not turn into a paid subscription by itself — when
        it ends, the App simply asks you to choose a plan. The trial is granted once per account, runs
        from the day the account is created, and is not extended by reinstalling the App or by signing
        in on another device. We may change or withdraw trial terms for future users, but not
        retroactively for a trial already running.
      </p>

      <h2>5. Subscriptions and payment</h2>

      <h3>5.1 What is on offer</h3>
      <p>
        After the trial, continued use requires ENYX Pro. It is sold either as an auto-renewing
        subscription, billed monthly or yearly, or as a one-time lifetime purchase. Indicative prices
        are {monthly.price} {monthly.per}, {yearly.price} {yearly.per}, and {lifetime.price}{" "}
        {lifetime.per}. All three unlock exactly the same features.
      </p>

      <h3>5.2 Prices</h3>
      <p>
        {PRICING.disclaimer} Prices are set per country and include applicable taxes where the store
        shows them inclusive of tax. We may change prices for future billing periods; where the law
        requires it, you will be notified in advance and the change will not take effect until your
        next renewal, so you always have the chance to cancel first.
      </p>

      <h3>5.3 Billing and renewal</h3>
      <p>
        Purchases are processed by Apple through the App Store or by Google through Google Play, under
        their terms and using the payment method on your store account. We never receive your payment
        details. A subscription renews automatically for the same period unless you cancel it at least
        24 hours before the end of the current period, and your account is charged for renewal within
        the 24 hours before the period ends. The lifetime purchase is a one-time payment and does not
        renew.
      </p>

      <h3>5.4 Cancelling</h3>
      <p>
        You can cancel at any time, and you keep access until the end of the period you have already
        paid for. Cancellation is done in your store account — on iOS in Settings → your name →
        Subscriptions, on Android in Google Play → Payments and subscriptions. We cannot cancel a
        store subscription for you, and deleting the App or your ENYX account does not cancel it.
      </p>

      <h3>5.5 Refunds and your right of withdrawal</h3>
      <p>
        As a consumer in the European Union you generally have 14 days to withdraw from a contract for
        digital content. Because the App gives you immediate access on purchase, that right ends once
        supply has begun with your prior express consent and your acknowledgement that you thereby
        lose the right of withdrawal — which is what you give when you confirm the purchase in the
        store.
      </p>
      <p>
        Refunds are handled by Apple and Google under their own policies, not by us; request one
        through the store you bought from. If you believe you have a statutory right to a refund that
        the store has declined, write to us at <a href={mail}>{CONTACT_EMAIL}</a> and we will look at
        it. Nothing in this section limits mandatory consumer rights you have under the law of your
        country of residence.
      </p>

      <h2>6. Your data and content</h2>
      <p>
        You own the training data you enter. We do not claim any ownership of it. You grant us only
        the limited permission needed to host, store, back up, sync and display it back to you so the
        App can function — nothing more, and it ends when you delete the data or your account. We do
        not use your training data to advertise to you or sell it to anyone, as set out in the{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
      <p>
        The App can export everything you have logged to a file you keep. We recommend exporting
        periodically. While we take backups, you are responsible for retaining your own copy of
        anything you would be upset to lose.
      </p>

      <h2>7. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>use the App for any unlawful purpose, or in breach of these Terms;</li>
        <li>
          attempt to gain unauthorised access to the App, our servers, or another user&apos;s account;
        </li>
        <li>
          reverse engineer, decompile or disassemble the App, except to the extent that applicable law
          expressly permits it despite this restriction;
        </li>
        <li>
          circumvent, disable or interfere with the trial, the paywall, licence checks or any security
          feature;
        </li>
        <li>
          resell, sublicense, rent or otherwise make the App available to third parties, or share an
          account so that more than one person uses a single licence;
        </li>
        <li>
          use automated means to access the service in a way that places an unreasonable load on it,
          or that scrapes data from it;
        </li>
        <li>upload content that is unlawful or that infringes someone else&apos;s rights.</li>
      </ul>
      <p>
        We may suspend or terminate access that breaches this section. Where the breach is not serious
        and can be fixed, we will normally warn you first.
      </p>

      <h2>8. Health and safety — please read this one</h2>
      <div className="note">
        <p>
          ENYX is a logbook. It records the numbers you type in. It is not a medical device, it does
          not provide medical, diagnostic or therapeutic advice, and nothing in it is a
          recommendation about what is safe for you to lift or do.
        </p>
      </div>
      <p>
        Strength training carries an inherent risk of injury. Consult a qualified physician before
        starting or changing any exercise programme, particularly if you have or suspect a medical
        condition, are pregnant, are recovering from injury, or are taking medication. Stop
        immediately and seek medical attention if you experience pain, dizziness, shortness of breath
        or any other warning sign.
      </p>
      <p>
        Any figure the App displays — including personal records, estimated one-rep maxima, volume
        totals and trends — is arithmetic performed on data you entered. Estimates such as a
        calculated one-rep maximum are approximations from a general formula, are not measurements,
        and must not be used as a target or as a basis for deciding what to attempt. You are solely
        responsible for the exercises you choose, the loads you use, your technique, and your
        decisions about your own training and health. To the fullest extent permitted by law, we
        accept no liability for injury, harm or loss resulting from physical activity you undertake.
      </p>

      <h2>9. Third-party exercise content</h2>
      <p>
        The App includes a browsable exercise library assembled from a publicly available third-party
        dataset, with images served by that source. This material is provided for reference only. We
        do not warrant that its descriptions, classifications or images are accurate, complete or
        appropriate for you, and it is not instruction in technique.
      </p>

      <h2>10. Availability and changes to the App</h2>
      <p>
        We aim to keep ENYX working and available, but we do not guarantee uninterrupted or error-free
        operation. Access can be affected by maintenance, by your device or connection, or by
        third-party services outside our control. The App is offline-first and continues to record
        your sessions locally when there is no connection.
      </p>
      <p>
        We may add, change or remove features, and we may issue updates, including over-the-air
        updates, which may be required for the App to keep working. If we ever discontinue the App
        entirely, we will give reasonable notice so you can export your data, and where a paid
        subscription period has not run out we will provide a pro-rata refund or arrange one through
        the relevant store.
      </p>

      <h2>11. Intellectual property</h2>
      <p>
        The App, the Site, their design, code, text, graphics and the ENYX name and logo are owned by{" "}
        {COMPANY.name} and protected by intellectual property law. Subject to these Terms and to your
        having an active trial, subscription or lifetime licence, we grant you a personal,
        non-exclusive, non-transferable, revocable licence to install and use the App on devices you
        own or control, for your own personal, non-commercial use. All rights not expressly granted
        are reserved. This licence ends automatically if these Terms end.
      </p>

      <h2>12. Disclaimer of warranties</h2>
      <p>
        To the fullest extent permitted by law, the App and the Site are provided &ldquo;as is&rdquo;
        and &ldquo;as available&rdquo;, without warranties of any kind, whether express or implied,
        including implied warranties of merchantability, fitness for a particular purpose,
        satisfactory quality, accuracy and non-infringement. We do not warrant that the App will meet
        your requirements, that it will be uninterrupted or error-free, or that data will never be
        lost.
      </p>
      <p>
        Nothing in this section affects the statutory guarantees and remedies that consumer law in
        your country of residence gives you and that cannot be excluded by agreement, including your
        rights in respect of digital content that is not supplied in conformity with the contract.
      </p>

      <h2>13. Limitation of liability</h2>
      <p>
        Nothing in these Terms excludes or limits our liability for death or personal injury caused by
        our negligence, for fraud or fraudulent misrepresentation, for gross negligence or wilful
        misconduct, or for any other liability that cannot lawfully be excluded or limited. Consumers
        keep all mandatory rights under the law of their country of residence.
      </p>
      <p>Subject to that, and to the fullest extent permitted by law:</p>
      <ul>
        <li>
          we are not liable for indirect, incidental, special, punitive or consequential loss, or for
          loss of profit, revenue, goodwill, opportunity or anticipated savings;
        </li>
        <li>
          we are not liable for loss or corruption of data, beyond our obligation to take reasonable
          care and to provide the export function that lets you keep your own copy;
        </li>
        <li>
          our total aggregate liability arising out of or in connection with these Terms or your use
          of ENYX is limited to the greater of the amount you actually paid us for ENYX in the twelve
          months before the event giving rise to the claim, or fifty euros (€50).
        </li>
      </ul>
      <p>
        These limits apply however the liability arises, whether in contract, tort including
        negligence, or otherwise, and they reflect the fact that ENYX is a low-cost consumer app and
        that its price is set on the basis of this allocation of risk.
      </p>

      <h2>14. Your responsibility to us</h2>
      <p>
        If a third party brings a claim against us because you used ENYX unlawfully, in breach of
        these Terms, or in a way that infringes their rights, you agree to be responsible for the
        losses and reasonable costs we incur as a result. This applies only to the extent the claim
        is caused by your own conduct, and we will tell you promptly about any such claim and not
        settle it without consulting you.
      </p>

      <h2>15. Suspension and termination</h2>
      <p>
        You can stop using ENYX at any time and delete your account in Settings. We may suspend or
        terminate your access if you materially breach these Terms, if we are required to by law, or
        if we discontinue the App under section 10. Where we terminate for a breach that was not
        serious, we will refund any unused portion of a paid period. Sections that by their nature
        should survive termination — including sections 6, 8, 11, 12, 13, 14 and 18 — continue to
        apply.
      </p>

      <h2>16. App Store and Google Play</h2>
      <p>
        These Terms are between you and {COMPANY.name} only, and not with Apple Inc. or Google LLC.
        Where you obtained the App from the App Store, you acknowledge that:
      </p>
      <ul>
        <li>Apple has no obligation to provide maintenance or support for the App;</li>
        <li>
          if the App fails to conform to any applicable warranty, you may notify Apple, and Apple may
          refund the purchase price; to the maximum extent permitted by law, Apple has no other
          warranty obligation with respect to the App;
        </li>
        <li>
          Apple is not responsible for addressing any claim by you or a third party relating to the
          App, including product liability claims, claims that the App fails to conform to a legal or
          regulatory requirement, and claims arising under consumer protection or similar
          legislation;
        </li>
        <li>
          Apple is not responsible for the investigation, defence, settlement or discharge of any
          third-party claim that the App infringes intellectual property rights;
        </li>
        <li>
          you represent that you are not located in a country subject to a U.S. Government embargo or
          designated as a &ldquo;terrorist supporting&rdquo; country, and that you are not on any
          U.S. Government list of prohibited or restricted parties;
        </li>
        <li>
          Apple and its subsidiaries are third-party beneficiaries of these Terms and, upon your
          acceptance, have the right to enforce them against you.
        </li>
      </ul>
      <p>
        Where you obtained the App from Google Play, the Google Play Terms of Service apply to that
        distribution and purchase relationship in addition to these Terms.
      </p>

      <h2>17. Changes to these Terms</h2>
      <p>
        We may update these Terms as ENYX changes. The date at the top reflects the current version.
        If a change is material and affects you as an existing subscriber, we will give reasonable
        notice in the App before it takes effect, and you may end your subscription before it does. If
        you keep using ENYX after a change takes effect, the updated Terms apply.
      </p>

      <h2>18. Governing law and disputes</h2>
      <p>
        These Terms are governed by the law of the Slovak Republic, excluding its conflict-of-law
        rules and the United Nations Convention on Contracts for the International Sale of Goods. If
        you are a consumer resident in the European Union, this choice of law does not deprive you of
        the protection of mandatory provisions of the law of your country of residence, and you may
        bring proceedings in the courts of that country as well as in Slovakia.
      </p>
      <p>
        We would much rather sort a problem out directly, so please write to us first at{" "}
        <a href={mail}>{CONTACT_EMAIL}</a>. Consumers in the EU may also use the European
        Commission&apos;s online dispute resolution platform at{" "}
        <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noreferrer">
          ec.europa.eu/consumers/odr
        </a>
        , and may turn to the relevant alternative dispute resolution body — in Slovakia, the Slovak
        Trade Inspection (Slovenská obchodná inšpekcia).
      </p>

      <h2>19. General</h2>
      <p>
        If any provision of these Terms is found unenforceable, the rest remain in force and the
        unenforceable part applies to the maximum extent permitted. Our failure to enforce a provision
        is not a waiver of it. You may not transfer your rights under these Terms without our consent;
        we may transfer ours to an acquirer of the business, provided your rights are not reduced.
        Neither party is liable for failure to perform caused by events beyond its reasonable control.
        These Terms and the Privacy Policy are the entire agreement between us about ENYX.
      </p>

      <h2>20. Contact</h2>
      <p>
        Write to us at <a href={mail}>{CONTACT_EMAIL}</a>. We are a small operation and a real person
        answers.
      </p>
    </LegalPage>
  );
}
