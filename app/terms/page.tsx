import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and conditions for using DailyLifeCare website. Read about user responsibilities, content usage, and our terms of service.",
});

export default function TermsPage() {
  return (
    <div className="py-12 bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
          Terms & Conditions
        </h1>
        <div className="text-sm text-gray-600 dark:text-gray-400 mb-8">
          Last updated: January 31, 2026
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Agreement to Terms
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              By accessing and using DailyLifeCare ("Website"), you accept and
              agree to be bound by these Terms and Conditions. If you do not agree
              with these terms, please do not use our website.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Intellectual Property Rights
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              All content on this website, including but not limited to text,
              graphics, logos, images, and software, is the property of
              DailyLifeCare and is protected by copyright and intellectual property
              laws.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              You may not reproduce, distribute, modify, or create derivative works
              from any content without our express written permission.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              User Responsibilities
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-2">
              You agree to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
              <li>Use the website only for lawful purposes</li>
              <li>Not engage in any activity that disrupts or interferes with the website</li>
              <li>Not attempt to gain unauthorized access to any part of the website</li>
              <li>Not use the website to transmit harmful or malicious code</li>
              <li>Respect the intellectual property rights of others</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Content Accuracy
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              While we strive to provide accurate information, we make no
              warranties about the completeness, reliability, or accuracy of
              information on the website. Any action you take based on the
              information on this website is strictly at your own risk.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Third-Party Links
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Our website may contain links to third-party websites. These links are
              provided for convenience only. We have no control over and assume no
              responsibility for the content, privacy policies, or practices of any
              third-party websites.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Limitation of Liability
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              DailyLifeCare shall not be liable for any indirect, incidental,
              special, consequential, or punitive damages resulting from your use or
              inability to use the website, even if we have been advised of the
              possibility of such damages.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Indemnification
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              You agree to indemnify and hold DailyLifeCare harmless from any
              claims, damages, or expenses arising from your use of the website or
              violation of these terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Termination
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We reserve the right to terminate or suspend access to our website
              immediately, without prior notice, for any reason, including breach of
              these Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Changes to Terms
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We reserve the right to modify these terms at any time. Changes will
              be effective immediately upon posting. Your continued use of the
              website after changes indicates acceptance of the modified terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Governing Law
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              These terms shall be governed by and construed in accordance with the
              laws of India, without regard to its conflict of law provisions.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Contact Information
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              If you have questions about these Terms & Conditions, contact us:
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
