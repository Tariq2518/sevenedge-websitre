import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { LegalPage, Section, B, Ext } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "StepRush Privacy Policy",
  description:
    "How the StepRush step counter handles your steps, your optional racing account, ads and purchases.",
  alternates: { canonical: "/steprush/privacy" },
  // Reached from the app and its details page only: kept out of search results.
  robots: { index: false, follow: false },
};

// Fixed (not auto-updated) so the legal document stays stable.
const EFFECTIVE_DATE = "December 5, 2026";

export default function StepRushPrivacy() {
  return (
    <LegalPage app="StepRush" title="Privacy Policy" effective={EFFECTIVE_DATE}>
      <section>
        <p>
          StepRush is a step counter with a daily walking race, published by {siteConfig.name}{" "}
          (&ldquo;we&rdquo;, &ldquo;us&rdquo;). This policy explains what the app collects, why,
          and the choices you have. In short: counting steps works without an account and your
          steps stay on your phone. Only if you sign in to race do we keep a small racing profile
          on our server.
        </p>
      </section>

      <Section title="Without an account">
        <p className="mt-3">
          <B>Steps.</B> StepRush reads your phone&rsquo;s built-in step sensor, which needs the
          Android &ldquo;Physical activity&rdquo; permission. Step counts, your daily goal,
          history, badges, coins and mascots are stored only on your phone.
        </p>
        <p className="mt-3">
          <B>Height, weight and stride.</B> If you enter them, they are used on your phone to
          estimate distance and calories. They are never sent to us.
        </p>
        <p className="mt-3">
          <B>Car and bike detection.</B> So that bumps in a car, bus or on a bike are not counted
          as steps, StepRush asks Google Play services&rsquo; activity recognition whether you are
          walking or in a vehicle. This uses the same &ldquo;Physical activity&rdquo; permission,
          happens on your phone and is never sent to us.
        </p>
        <p className="mt-3">
          <B>Watch and band steps (Health Connect).</B> If you turn on Wearable sync, StepRush
          reads your step counts from Health Connect, where watches and bands such as Fitbit,
          Galaxy Watch, Wear OS and Garmin share them. Access is read-only and limited to steps:
          StepRush never writes to Health Connect and does not read any other health data. These
          steps are used only to show your daily total and history on your phone. They are not
          sent to our race server (races use the steps your phone counts), not used for ads, and
          not sold or shared. You can turn access off at any time in Health Connect.
        </p>
        <p className="mt-3">
          <B>Backup file.</B> StepRush saves a backup of your step and water history to the
          Documents/StepRush folder on your phone so you can restore it after reinstalling. The
          file stays on your phone and is never uploaded by us.
        </p>
        <p className="mt-3">
          <B>Water reminders.</B> Glasses of water you log and your reminder hours are stored
          only on your phone.
        </p>
        <p className="mt-3">
          <B>No location.</B> StepRush does not use GPS or collect your location. Your country
          is taken from your phone&rsquo;s region setting and you can change it.
        </p>
        <p className="mt-3">
          <B>Notifications.</B> A notification shows today&rsquo;s steps so counting keeps
          running in the background. It is created on your phone.
        </p>
      </Section>

      <Section title="If you sign in to race">
        <p className="mt-3">
          Races, leagues and friends need an account. You sign in with Google through Firebase
          Authentication. We receive a user ID for your account; we do not store your real name
          or email address on our race server and other walkers never see them.
        </p>
        <p className="mt-3">Our race server keeps:</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>the racer name you pick (for example &ldquo;SunnyMoth&rdquo;), your country and your mascot&rsquo;s colours;</li>
          <li>your daily step totals for the last two weeks, your race score, items used and league points;</li>
          <li>your friend code, your friends list and the friend races or step rooms you join.</li>
        </ul>
        <p className="mt-3">
          Other walkers can see your racer name, mascot, country, race score and league points.
          Firebase App Check (Google Play Integrity) is used to confirm requests come from the
          real app, which helps keep races fair.
        </p>
      </Section>

      <Section title="Ads and purchases">
        <p className="mt-3">
          <B>Ads.</B> StepRush may show ads through Google AdMob, including optional ads you can
          watch for a reward. AdMob may collect device identifiers such as the advertising ID
          and similar data to show and measure ads. You can reset or delete your advertising ID
          in your phone&rsquo;s settings. StepRush Plus and the one-time &ldquo;Remove ads&rdquo;
          purchase turn ads off.
        </p>
        <p className="mt-3">
          <B>Purchases.</B> Subscriptions and purchases are handled by Google Play Billing. We
          learn whether a purchase is active; we never see your payment details.
        </p>
        <p className="mt-3">
          <B>Invite links.</B> When you install from a friend&rsquo;s invite link, the Google Play
          Install Referrer passes the invite code to the app so it can add the friend or race.
        </p>
      </Section>

      <Section title="Third-party services">
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            <Ext href="https://firebase.google.com/support/privacy">Firebase Authentication and App Check</Ext>{" "}
            (Google) — sign-in and app integrity
          </li>
          <li>
            <Ext href="https://policies.google.com/technologies/ads">Google AdMob</Ext> — ads
          </li>
          <li>
            <Ext href="https://policies.google.com/privacy">Google Play services</Ext> — billing and install referrer
          </li>
          <li>
            <Ext href="https://support.google.com/android/answer/12201227">Health Connect</Ext> (Google) — optional, read-only watch and band steps
          </li>
          <li>
            <Ext href="https://www.cloudflare.com/privacypolicy/">Cloudflare</Ext> — hosts our race server
          </li>
        </ul>
      </Section>

      <Section title="How long we keep data and how to delete it">
        <p className="mt-3">
          Data on your phone stays until you clear the app&rsquo;s data or uninstall it. Racing
          data is kept while your account exists. To delete it, open StepRush &rarr; Me &rarr;
          Settings &rarr; <B>Delete account</B>. This removes your profile, step totals, league
          entries, friends and rooms from our server; past race tables keep a place-holder
          &ldquo;Walker&rdquo; name so other people&rsquo;s results stay correct. You can also ask
          us to delete your data by email at{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-content-primary hover:text-brand hover:underline">
            {siteConfig.email}
          </a>
          .
        </p>
      </Section>

      <Section title="Security">
        <p className="mt-3">
          Data sent between the app and our server is encrypted in transit (HTTPS). No method of
          storage or transmission is completely secure, but we keep what we hold to the minimum
          needed to run races.
        </p>
      </Section>

      <Section title="Children">
        <p className="mt-3">
          StepRush is not directed at children under 13, and we do not knowingly collect personal
          information from them. If you believe a child has created a racing account, contact us
          and we will delete it.
        </p>
      </Section>

      <Section title="Your rights">
        <p className="mt-3">
          Depending on where you live, you may have the right to access, correct or delete your
          personal data, or to object to its use. Contact us and we will respond within a
          reasonable time.
        </p>
      </Section>

      <Section title="Changes">
        <p className="mt-3">
          We may update this policy. Material changes will be shown in the app or on this page
          with a new effective date.
        </p>
      </Section>

      <Section title="Contact">
        <p className="mt-3">
          Questions about this policy:{" "}
          <a href={`mailto:${siteConfig.email}`} className="text-content-primary hover:text-brand hover:underline">
            {siteConfig.email}
          </a>
          .
        </p>
      </Section>
    </LegalPage>
  );
}
