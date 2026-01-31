import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Disclaimer",
  description:
    "Important disclaimer about health information on DailyLifeCare. Read about our medical advice disclaimer and content accuracy limitations.",
});

export default function DisclaimerPage() {
  return (
    <div className="py-12 bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
          Disclaimer
        </h1>
        <div className="text-sm text-gray-600 dark:text-gray-400 mb-8">
          Last updated: January 31, 2026
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Medical Disclaimer
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              The information provided on DailyLifeCare is for general
              informational and educational purposes only. It is not intended to be
              a substitute for professional medical advice, diagnosis, or treatment.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              <strong>Always seek the advice of your physician or other qualified
              health provider with any questions you may have regarding a medical
              condition.</strong> Never disregard professional medical advice or
              delay in seeking it because of something you have read on this
              website.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              If you think you may have a medical emergency, call your doctor or
              emergency services immediately. DailyLifeCare does not recommend or
              endorse any specific tests, physicians, products, procedures,
              opinions, or other information that may be mentioned on the website.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              No Professional Relationship
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Your use of this website does not create a doctor-patient or any
              other professional relationship with DailyLifeCare or any of its
              contributors. The information you obtain from this website is not
              professional advice and should not be used to diagnose, treat, cure,
              or prevent any disease or health condition.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Content Accuracy
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              While we strive to provide accurate and up-to-date information, we
              make no representations or warranties of any kind, express or implied,
              about the completeness, accuracy, reliability, suitability, or
              availability of the information, products, services, or related
              graphics contained on the website.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              The content on our website may contain errors or inaccuracies and may
              not be complete or current. We reserve the right to correct any
              errors or omissions and to change or update information at any time
              without prior notice.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              External Links Disclaimer
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Our website may contain links to external websites that are not
              provided or maintained by us. Please note that we do not guarantee the
              accuracy, relevance, timeliness, or completeness of any information on
              these external websites.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We are not responsible for the content of externally linked websites.
              The inclusion of any links does not necessarily imply a recommendation
              or endorse the views expressed within them.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Testimonials Disclaimer
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Any testimonials or success stories presented on this website
              represent individual experiences and do not guarantee that you will
              achieve the same results. Individual results may vary based on many
              factors including but not limited to personal health conditions,
              lifestyle, and adherence to recommendations.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Affiliate Disclaimer
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Our website may contain affiliate links to products or services. If
              you purchase through these links, we may receive a commission at no
              additional cost to you. However, we only recommend products or
              services that we believe will add value to our readers. The decision
              to purchase is entirely yours.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Limitation of Liability
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              In no event shall DailyLifeCare, its contributors, or affiliates be
              liable for any direct, indirect, incidental, consequential, or
              punitive damages arising out of your access to, or use of, the
              website or any content therein. This includes but is not limited to
              personal injury, loss of data, or loss of profits.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Use at Your Own Risk
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Any reliance you place on the information provided on this website is
              strictly at your own risk. Before beginning any health regimen,
              dietary changes, exercise program, or taking any supplements, we
              strongly recommend consulting with a qualified healthcare
              professional.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              The home remedies and natural treatments mentioned on our website are
              based on traditional practices and general health information.
              Individual reactions may vary, and what works for one person may not
              work for another.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Changes to This Disclaimer
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We reserve the right to modify this disclaimer at any time. Changes
              will be effective immediately upon posting on the website. Your
              continued use of the website following any changes indicates your
              acceptance of the modified disclaimer.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Contact Us
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              If you have any questions about this disclaimer, please contact us:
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
