import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Privacy, Terms & Support",
  description:
    "Official privacy policy, subscription terms, support, and wellness information for Move with Grandma Yogi.",
};

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Move with Grandma Yogi home">
          <span className="brand-mark" aria-hidden="true">GY</span>
          <span>Move with Grandma Yogi</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
          <a href="#support">Support</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Gentle wellness for women 55+</p>
          <h1>A caring guide.<br />A clear next step.</h1>
          <p className="hero-text">
            Move with Grandma Yogi brings personalized, low-pressure movement
            and everyday wellness routines to your iPhone—always at your pace.
          </p>
          <div className="hero-actions">
            <a className="button" href="#support">Get app support</a>
            <span className="availability">iPhone app · App Store launch in progress</span>
          </div>
          <p className="disclosure">
            Grandma Yogi is your digital wellness guide and companion, not a
            healthcare professional.
          </p>
        </div>
        <div className="portrait-card">
          <Image
            src="/grandma-yogi-welcome.png"
            alt="Grandma Yogi moving joyfully at home"
            width={1144}
            height={2048}
            sizes="(max-width: 840px) 100vw, 46vw"
            preload
            unoptimized
          />
          <div className="portrait-caption">
            <strong>Small steps count.</strong>
            <span>Move gently. Stay curious.</span>
          </div>
        </div>
      </section>

      <section className="quick-links" aria-label="Page sections">
        <a href="#privacy">
          <span>01</span>
          <strong>Privacy</strong>
          <small>What stays on your device</small>
        </a>
        <a href="#terms">
          <span>02</span>
          <strong>Subscription terms</strong>
          <small>Clear billing and renewal details</small>
        </a>
        <a href="#support">
          <span>03</span>
          <strong>Support</strong>
          <small>Purchases, reminders, and help</small>
        </a>
      </section>

      <section className="content-section" id="privacy">
        <div className="section-label">Privacy Policy · Effective August 30, 2026</div>
        <h2>Your wellness choices stay on your device.</h2>
        <div className="content-grid">
          <div className="lead-card">
            <p>
              Move with Grandma Yogi does not require an account and does not
              transmit your quiz answers or wellness choices to our servers.
            </p>
          </div>
          <div className="prose">
            <h3>Information stored locally</h3>
            <p>
              The app stores your quiz choices, personalized plan, activity
              progress, streak, onboarding status, and reminder preference in
              local storage on your device. This information is used only to
              personalize the app and remember your progress.
            </p>

            <h3>Purchases</h3>
            <p>
              Apple processes subscriptions through StoreKit. We do not receive
              or store your payment-card details. Apple may provide subscription
              status so the app can unlock paid features.
            </p>

            <h3>Notifications</h3>
            <p>
              If you opt in, iOS stores and delivers one daily reminder at the
              time you choose. You can change or disable it in the app or in
              iPhone Settings.
            </p>

            <h3>Analytics and tracking</h3>
            <p>
              This launch version does not send product events to a third-party
              advertising or analytics service, does not track you across apps
              or websites, and does not sell personal information. It writes
              limited diagnostic events to Apple&apos;s local unified logging
              system to help identify technical issues.
            </p>

            <h3>Retention and deletion</h3>
            <p>
              Local app data remains until you choose “Start over,” delete the
              app, or erase the device. You can remove notification permission
              in iPhone Settings. Because there is no Move with Grandma Yogi
              account or server-side profile, there is no remote profile to
              delete.
            </p>

            <h3>Contact</h3>
            <p>
              Questions about privacy can be sent to{" "}
              <a href="mailto:grandmayogi77@yahoo.com">
                grandmayogi77@yahoo.com
              </a>.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section warm" id="terms">
        <div className="section-label">Subscription Terms · Effective September 14, 2026</div>
        <h2>Simple pricing. No hidden renewal language.</h2>
        <div className="terms-grid">
          <article>
            <span className="plan-tag">Weekly</span>
            <h3>$9.99 per week</h3>
            <p>
              Payment is charged to your Apple Account when you subscribe. The
              subscription renews weekly unless canceled.
            </p>
          </article>
          <article className="best-value">
            <span className="plan-tag">Best value</span>
            <h3>$59.99 per year</h3>
            <p>
              One annual payment, renewing yearly unless canceled. Apple
              confirms the localized price before purchase.
            </p>
          </article>
        </div>
        <div className="prose wide">
          <h3>Access</h3>
          <p>
            After the personalized-plan preview, an active weekly or annual
            subscription is required to open the full daily plan and routines.
          </p>
          <h3>Billing and renewal</h3>
          <p>
            Payment is charged to your Apple Account when you confirm a purchase.
            Subscriptions renew automatically unless canceled at least 24 hours
            before the current billing period ends. Prices may vary by storefront
            and are always confirmed by Apple before purchase.
          </p>
          <h3>Cancel or manage</h3>
          <p>
            On iPhone, open Settings, tap your name, then tap Subscriptions and
            choose Move with Grandma Yogi. Deleting the app does not cancel a
            subscription.
          </p>
          <h3>License and wellness terms</h3>
          <p>
            Move with Grandma Yogi provides general wellness education, not
            medical advice, diagnosis, or treatment. Stop for pain, dizziness,
            shortness of breath, or unusual discomfort. Use is also subject to{" "}
            <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
              Apple&apos;s Standard Licensed Application End User License Agreement
            </a>.
          </p>
        </div>
      </section>

      <section className="content-section" id="support">
        <div className="section-label">App Support</div>
        <h2>We&apos;re here to help.</h2>
        <div className="support-layout">
          <div className="contact-card">
            <p className="eyebrow">Email support</p>
            <h3>Tell us what happened.</h3>
            <p>
              Include your iPhone model and what you were trying to do. Please
              do not email medical or payment-card information.
            </p>
            <a className="button" href="mailto:grandmayogi77@yahoo.com">
              Email Move with Grandma Yogi support
            </a>
          </div>
          <div className="faq">
            <details>
              <summary>How do I restore a purchase?</summary>
              <p>
                Open Move with Grandma Yogi, go to the subscription screen, and
                tap Restore. Use the same Apple Account that made the purchase.
              </p>
            </details>
            <details>
              <summary>How do I cancel?</summary>
              <p>
                Open iPhone Settings, tap your name, choose Subscriptions, then
                Move with Grandma Yogi. Apple controls billing and cancellation.
              </p>
            </details>
            <details>
              <summary>How do I change the daily reminder?</summary>
              <p>
                In Move with Grandma Yogi, open the menu and choose Daily
                reminder. You can change the time or turn the reminder off.
              </p>
            </details>
            <details>
              <summary>Is this medical advice?</summary>
              <p>
                No. Grandma Yogi offers general wellness education only. Speak
                with a qualified healthcare professional about personal health
                concerns or before starting a new movement routine.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="content-section about" id="about">
        <div>
          <div className="section-label">About your guide</div>
          <h2>A caring guide for everyday movement.</h2>
        </div>
        <div className="prose">
          <p>
            Grandma Yogi is a warm, encouraging digital wellness guide created
            especially for women 55 and over. Her purpose is simple: help gentle
            movement and everyday wellness feel clear, welcoming, and easier to
            return to.
          </p>
          <p>
            She is a digital character and wellness companion, not a healthcare
            professional. The app provides general educational guidance and
            cannot take your personal medical history into account or replace
            advice from a qualified healthcare professional.
          </p>
        </div>
      </section>

      <footer>
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">GY</span>
          <span>Move with Grandma Yogi</span>
        </div>
        <p>General wellness guidance, not medical advice.</p>
        <p>© 2026 Mandla Mwangu · Move with Grandma Yogi</p>
      </footer>
    </main>
  );
}
