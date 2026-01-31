import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Privacy Policy",
  description:
    "DailyLifeCare privacy policy. Learn how we collect, use, and protect your data, including Google AdSense and Analytics information.",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="py-12 bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
          Privacy Policy
        </h1>
        <div className="text-sm text-gray-600 dark:text-gray-400 mb-8">
          Last updated: January 31, 2026
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Introduction
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Welcome to DailyLifeCare ("we," "our," or "us"). We are committed to
              protecting your personal information and your right to privacy. This
              Privacy Policy explains how we collect, use, disclose, and safeguard
              your information when you visit our website dailylifecare.com.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Please read this privacy policy carefully. By using our website, you
              agree to the collection and use of information in accordance with this
              policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Information We Collect
            </h2>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 mt-6">
              Automatically Collected Information
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              When you visit our website, we automatically collect certain
              information about your device, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
              <li>Your IP address</li>
              <li>Browser type and version</li>
              <li>Operating system</li>
              <li>Pages you visit on our site</li>
              <li>Time and date of your visit</li>
              <li>Time spent on pages</li>
              <li>Referring website addresses</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Cookies and Tracking Technologies
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              We use cookies and similar tracking technologies to track activity on
              our website and store certain information. Cookies are files with a
              small amount of data that are sent to your browser from a website and
              stored on your device.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2">
              We use the following types of cookies:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
              <li>
                <strong>Essential Cookies:</strong> Required for the website to
                function properly
              </li>
              <li>
                <strong>Analytics Cookies:</strong> Help us understand how visitors
                use our website
              </li>
              <li>
                <strong>Advertising Cookies:</strong> Used to deliver relevant
                advertisements
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Third-Party Services
            </h2>
            
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 mt-6">
              Google AdSense
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              We use Google AdSense to display advertisements on our website. Google
              uses cookies to serve ads based on your prior visits to our website or
              other websites. Google's use of advertising cookies enables it and its
              partners to serve ads to you based on your visit to our site and/or
              other sites on the Internet.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              You may opt out of personalized advertising by visiting{" "}
              <a
                href="https://www.google.com/settings/ads"
                className="text-blue-600 dark:text-blue-400 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Ads Settings
              </a>
              .
            </p>

            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 mt-6">
              Google Analytics
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              We use Google Analytics to analyze how users interact with our
              website. Google Analytics collects information such as how often users
              visit the site, what pages they visit, and what other sites they used
              prior to coming to our site. We use this information to improve our
              website and services.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Google Analytics uses cookies to collect this information. The
              information generated by the cookie about your use of the website will
              be transmitted to and stored by Google on servers in the United
              States.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              How We Use Your Information
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2">
              We use the collected information for various purposes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
              <li>To provide, maintain, and improve our website</li>
              <li>To understand how users interact with our content</li>
              <li>To develop new features and functionality</li>
              <li>To communicate with you about updates or changes</li>
              <li>To display relevant advertisements</li>
              <li>To detect, prevent, and address technical issues</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Data Sharing and Disclosure
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              We do not sell, trade, or rent your personal information to third
              parties. We may share your information with:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
              <li>
                <strong>Service Providers:</strong> Third-party companies who
                provide services on our behalf (Google AdSense, Google Analytics)
              </li>
              <li>
                <strong>Legal Requirements:</strong> If required by law or to
                protect our rights
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Your Rights and Choices
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2">
              You have the following rights regarding your personal information:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
              <li>The right to access your personal data</li>
              <li>The right to correct inaccurate data</li>
              <li>The right to delete your data</li>
              <li>The right to opt-out of cookies (except essential ones)</li>
              <li>The right to opt-out of personalized advertising</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              To exercise these rights, please contact us at the email address
              provided below.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Data Security
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We implement appropriate technical and organizational security
              measures to protect your personal information. However, no method of
              transmission over the Internet or electronic storage is 100% secure,
              and we cannot guarantee absolute security.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Children's Privacy
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Our website is not intended for children under the age of 13. We do
              not knowingly collect personal information from children under 13. If
              you are a parent or guardian and believe your child has provided us
              with personal information, please contact us.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Changes to This Privacy Policy
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We may update our Privacy Policy from time to time. We will notify you
              of any changes by posting the new Privacy Policy on this page and
              updating the "Last updated" date. You are advised to review this
              Privacy Policy periodically for any changes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Contact Us
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              If you have any questions about this Privacy Policy, please contact
              us:
            </p>
            <ul className="list-none space-y-2 text-gray-700 dark:text-gray-300">
              <li>Email: contact@dailylifecare.com</li>
              <li>Website: dailylifecare.com</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
