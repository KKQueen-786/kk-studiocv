import { Link } from "wouter";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e8d9b0]">
      <header className="border-b border-white/8 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="text-amber-400 hover:text-amber-300 transition-colors text-sm"
          >
            ← Back to Home
          </Link>
          <span className="text-[#6b5a3e] text-xs">kk-studiocv</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-white mb-3">Privacy Policy</h1>
        <p className="text-[#6b5a3e] text-sm mb-12">
          Last updated: June 21, 2026
        </p>

        <div className="space-y-10 text-[#a09070] leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              1. Introduction
            </h2>
            <p>
              Welcome to KK-Studio ("we", "our", or "us"). We are committed to
              protecting your personal information and your right to privacy.
              This Privacy Policy explains how we collect, use, and share
              information about you when you use our website at{" "}
              <span className="text-amber-400">
                https://kk-studiocv.netlify.app/
              </span>{" "}
              and our resume building services.
            </p>
            <p className="mt-3">
              By using KK-Studio, you agree to the collection and use of
              information in accordance with this policy. Please read this
              policy carefully.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              2. Information We Collect
            </h2>
            <h3 className="text-base font-medium text-[#c4ad88] mb-2">
              2.1 Account Information
            </h3>
            <p>
              When you create an account, we collect your name, email address,
              and password through our authentication provider (Clerk). We do
              not store your password directly — it is securely managed by
              Clerk.
            </p>

            <h3 className="text-base font-medium text-[#c4ad88] mb-2 mt-5">
              2.2 Resume Data
            </h3>
            <p>
              The resume content you create — including your name, contact
              details, work experience, education, and skills — is stored
              locally in your browser's localStorage. This data does not leave
              your device and is not transmitted to or stored on our servers.
            </p>

            <h3 className="text-base font-medium text-[#c4ad88] mb-2 mt-5">
              2.3 Usage Data
            </h3>
            <p>
              We may automatically collect certain information when you visit
              our website, including your IP address, browser type, operating
              system, referring URLs, pages viewed, and the date/time of your
              visit. This data is used to improve our services and understand
              how users interact with KK-Studio.
            </p>

            <h3 className="text-base font-medium text-[#c4ad88] mb-2 mt-5">
              2.4 Cookies
            </h3>
            <p>
              We use cookies and similar tracking technologies to enhance your
              experience. Cookies help us remember your preferences and provide
              a personalized experience. You can instruct your browser to refuse
              all cookies, but some features of our service may not function
              properly without them.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              3. How We Use Your Information
            </h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside mt-3 space-y-2 ml-2">
              <li>
                Provide, operate, and maintain our resume building services
              </li>
              <li>Create and manage your user account</li>
              <li>Improve, personalize, and expand our website and services</li>
              <li>
                Understand how you use our services and analyze usage trends
              </li>
              <li>Communicate with you about updates, features, or support</li>
              <li>
                Comply with legal obligations and protect our legal rights
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              4. Google AdSense & Advertising
            </h2>
            <p>
              We use Google AdSense to display advertisements on our website.
              Google AdSense uses cookies and similar technologies to serve ads
              based on your prior visits to our website and other websites on
              the internet.
            </p>
            <p className="mt-3">
              Google's use of advertising cookies enables it and its partners to
              serve ads based on your visits to our site and/or other sites on
              the Internet. You may opt out of personalized advertising by
              visiting{" "}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 hover:text-amber-300"
              >
                Google Ads Settings
              </a>
              .
            </p>
            <p className="mt-3">
              For more information about how Google uses data when you use
              Google's partners' sites or apps, visit:{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 hover:text-amber-300"
              >
                Google Privacy & Terms
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              5. Third-Party Services
            </h2>
            <p>
              We use the following third-party services that may collect
              information about you:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-2 ml-2">
              <li>
                <strong className="text-[#c4ad88]">Clerk</strong> —
                Authentication and account management. See{" "}
                <a
                  href="https://clerk.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-amber-300"
                >
                  Clerk's Privacy Policy
                </a>
                .
              </li>
              <li>
                <strong className="text-[#c4ad88]">Google Analytics</strong> —
                Website traffic and usage analysis. See{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-amber-300"
                >
                  Google's Privacy Policy
                </a>
                .
              </li>
              <li>
                <strong className="text-[#c4ad88]">Google AdSense</strong> —
                Advertising. See{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-amber-300"
                >
                  Google's Privacy Policy
                </a>
                .
              </li>
            </ul>
            <p className="mt-3">
              These third-party services have their own privacy policies, and we
              recommend you review them. We are not responsible for the privacy
              practices of these third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              6. Data Storage & Security
            </h2>
            <p>
              Your resume data is stored locally in your browser using
              localStorage and is never transmitted to our servers. Your account
              credentials are securely managed by Clerk with industry-standard
              encryption.
            </p>
            <p className="mt-3">
              We implement appropriate technical and organizational security
              measures to protect your information against unauthorized access,
              alteration, disclosure, or destruction. However, no method of
              transmission over the Internet or electronic storage is 100%
              secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              7. Data Retention
            </h2>
            <p>
              We retain your account information for as long as your account is
              active or as needed to provide you services. You may delete your
              account at any time, which will remove your account information
              from our systems. Resume data stored locally in your browser can
              be cleared by you at any time through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              8. Your Rights
            </h2>
            <p>
              Depending on your location, you may have the following rights
              regarding your personal data:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-2 ml-2">
              <li>
                <strong className="text-[#c4ad88]">Access:</strong> The right to
                request a copy of the personal data we hold about you.
              </li>
              <li>
                <strong className="text-[#c4ad88]">Correction:</strong> The
                right to request that we correct any inaccurate personal data.
              </li>
              <li>
                <strong className="text-[#c4ad88]">Deletion:</strong> The right
                to request deletion of your personal data.
              </li>
              <li>
                <strong className="text-[#c4ad88]">
                  Opt-out of advertising:
                </strong>{" "}
                The right to opt out of personalized advertising.
              </li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, please contact us at the email
              address below.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              9. Children's Privacy
            </h2>
            <p>
              Resume Studio is not intended for use by children under the age of
              13. We do not knowingly collect personally identifiable
              information from children under 13. If you are a parent or
              guardian and believe your child has provided us with personal
              data, please contact us immediately so we can take appropriate
              action.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              10. Changes to This Privacy Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. We will
              notify you of any significant changes by posting the new Privacy
              Policy on this page with an updated "Last updated" date. We
              encourage you to review this Privacy Policy periodically for any
              changes. Your continued use of KK-Studio after any changes
              constitutes your acceptance of the new Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">
              11. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy or our data
              practices, please contact us:
            </p>
            <div className="mt-4 bg-[#111] border border-white/8 rounded-xl p-5 inline-block">
              <p>
                <strong className="text-[#c4ad88]">KK- Studio</strong>
              </p>
              <p className="mt-1">
                Website:{" "}
                <a
                  href="https://kk-studiocv.netlify.app"
                  className="text-amber-400 hover:text-amber-300"
                >
                  https://kk-studiocv.netlify.app
                </a>
              </p>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-white/8 py-8 px-6 mt-8">
        <div className="max-w-4xl mx-auto text-center text-xs text-[#6b5a3e]">
          © 2026 KK- Studio. All rights reserved. &nbsp;|&nbsp;
          <Link
            href="/privacy-policy"
            className="hover:text-amber-400 transition-colors"
          >
            Privacy Policy
          </Link>
        </div>
      </footer>
    </div>
  );
}
