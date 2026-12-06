import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { LegalPage, Section, B } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "StepRush Terms of Use",
  description: "The terms for using the StepRush step counter and its daily races.",
  alternates: { canonical: "/steprush/terms" },
  // Reached from the app and its details page only: kept out of search results.
  robots: { index: false, follow: false },
};

const EFFECTIVE_DATE = "December 6, 2026";

export default function StepRushTerms() {
  return (
    <LegalPage app="StepRush" title="Terms of Use" effective={EFFECTIVE_DATE}>
      <section>
        <p>
          These terms apply when you use StepRush, published by {siteConfig.name}{" "}
          (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By using the app you agree to them. If you do not
          agree, please don&rsquo;t use StepRush. How we handle your data is described in the{" "}
          <Link href="/steprush/privacy" className="text-content-primary hover:text-brand hover:underline">
            StepRush Privacy Policy
          </Link>
          .
        </p>
      </section>

      <Section title="Not medical advice">
        <p className="mt-3">
          StepRush is for fun and general fitness motivation. Step counts, distance and calories
          are estimates from your phone&rsquo;s sensor and may be inaccurate. The app does not
          give medical advice. Talk to a doctor before starting a new exercise routine, and stop
          if you feel pain, dizziness or shortness of breath.
        </p>
      </Section>

      <Section title="Walk safely">
        <p className="mt-3">
          Pay attention to your surroundings. Don&rsquo;t look at the app while crossing roads,
          driving or doing anything where distraction could be dangerous. You are responsible
          for your own safety while walking.
        </p>
      </Section>

      <Section title="Your racing account">
        <p className="mt-3">
          Racing needs you to sign in. Keep your account to yourself and pick a racer name that
          isn&rsquo;t offensive, hateful or pretending to be someone else. We may rename or remove
          names that break this rule.
        </p>
      </Section>

      <Section title="Fair play">
        <p className="mt-3">You agree not to:</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>fake steps using devices, shaking machines, emulators or modified apps;</li>
          <li>tamper with the app, its traffic or our server, or automate it;</li>
          <li>harass other walkers or abuse friend codes and invite links.</li>
        </ul>
        <p className="mt-3">
          We may reset scores, remove you from races or leagues, or suspend accounts that break
          these rules.
        </p>
      </Section>

      <Section title="Coins, items and rewards">
        <p className="mt-3">
          Coins, race items, mascots, sneakers and badges are virtual items inside the game. They
          have no cash value, can&rsquo;t be exchanged for money and can&rsquo;t be transferred.
          We may rebalance prices, rewards and race rules to keep the game fair. Daily races run
          from midnight to midnight in your time zone. When not enough walkers are online, some
          race seats are filled by computer-run racers.
        </p>
      </Section>

      <Section title="StepRush Plus and purchases">
        <p className="mt-3">
          <B>Subscriptions</B> (weekly or yearly StepRush Plus) are billed through Google Play and
          renew automatically until you cancel. Cancel any time in Google Play &rarr; Payments
          &amp; subscriptions; Plus stays active until the end of the period you paid for.{" "}
          <B>Remove ads</B> is a one-time purchase. Refunds follow Google Play&rsquo;s refund
          policy. Use &ldquo;Restore purchases&rdquo; in the app after reinstalling.
        </p>
      </Section>

      <Section title="Ads">
        <p className="mt-3">
          The free version shows ads from third parties. We aren&rsquo;t responsible for the
          content of ads or the sites they link to.
        </p>
      </Section>

      <Section title="Availability">
        <p className="mt-3">
          Step counting works offline. Races, leagues and friends need our server, which may
          sometimes be unavailable. We may change, pause or end features, including races and
          leagues, at any time.
        </p>
      </Section>

      <Section title="Ending use">
        <p className="mt-3">
          You can stop using StepRush and delete your racing account at any time in Settings
          &rarr; Delete account. We may suspend or end access if these terms are broken.
        </p>
      </Section>

      <Section title="Disclaimer and liability">
        <p className="mt-3">
          StepRush is provided &ldquo;as is&rdquo; without warranties of any kind. To the extent
          the law allows, we are not liable for indirect or consequential losses, lost data, or
          injuries arising from your use of the app. Nothing in these terms limits rights you
          have under consumer law that can&rsquo;t be excluded.
        </p>
      </Section>

      <Section title="Changes">
        <p className="mt-3">
          We may update these terms. Material changes will be shown in the app or on this page
          with a new effective date. Continuing to use StepRush after a change means you accept
          the new terms.
        </p>
      </Section>

      <Section title="Contact">
        <p className="mt-3">
          Questions about these terms:{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-content-primary hover:text-brand hover:underline">
            {siteConfig.email}
          </a>
          .
        </p>
      </Section>
    </LegalPage>
  );
}
