import { Heart, Target, Users, Award } from "lucide-react";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "About Us - DailyLifeCare Team",
  description:
    "Learn about DailyLifeCare's mission to provide reliable health and wellness information for Indian users. Discover our commitment to quality content and expert advice.",
});

export default function AboutPage() {
  return (
    <div className="py-12 bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          About DailyLifeCare
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-12 text-center max-w-3xl mx-auto">
          Your trusted partner in daily health and wellness, dedicated to
          providing evidence-based information for a healthier life.
        </p>

        {/* Mission Section */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-800 rounded-2xl p-8 mb-8">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Our Mission
              </h2>
            </div>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              At DailyLifeCare, our mission is to empower individuals with
              reliable, easy-to-understand health and wellness information that
              helps them make informed decisions about their daily lives. We
              believe that everyone deserves access to quality health knowledge,
              presented in a simple, practical manner.
            </p>
          </div>
        </section>

        {/* Why We Started */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Why We Started
          </h2>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              We noticed a growing need for trustworthy health information
              tailored specifically for Indian users. While the internet is filled
              with health content, much of it is either too complex, not relevant
              to Indian lifestyles, or lacks proper verification.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              DailyLifeCare was born from the desire to bridge this gap. We aim to
              provide practical solutions to everyday health problems that Indian
              people face, from hair care challenges in humid weather to managing
              stress in fast-paced urban environments.
            </p>
          </div>
        </section>

        {/* Our Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Health First
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                We prioritize evidence-based information and always recommend
                consulting healthcare professionals for serious health concerns.
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Community Focused
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Our content is specifically tailored for Indian users,
                considering local lifestyles, climate, and available resources.
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Quality Content
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Every article is carefully researched and reviewed to ensure
                accuracy and relevance to our readers' needs.
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Practical Solutions
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                We focus on actionable advice and home remedies that can be easily
                implemented in daily life.
              </p>
            </div>
          </div>
        </section>

        {/* What We Cover */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            What We Cover
          </h2>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              DailyLifeCare provides comprehensive information across multiple
              health and wellness categories:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
              <li>Hair & Skin Problems - Natural remedies and care tips</li>
              <li>Vitamins & Deficiency - Understanding nutritional needs</li>
              <li>Eye & Vision Issues - Protection and care in the digital age</li>
              <li>Mental Health & Stress - Managing daily stress and anxiety</li>
              <li>Fitness & Home Remedies - Simple exercises and natural treatments</li>
              <li>Lifestyle & Sleep - Improving daily habits for better health</li>
              <li>Phone & Screen Side Effects - Managing digital wellness</li>
            </ul>
          </div>
        </section>

        {/* Our Commitment */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">Our Commitment to You</h2>
            <p className="text-lg leading-relaxed mb-4">
              We're committed to providing you with content that is:
            </p>
            <ul className="space-y-2 text-lg">
              <li>✓ Easy to understand and implement</li>
              <li>✓ Based on credible sources and research</li>
              <li>✓ Relevant to Indian lifestyle and conditions</li>
              <li>✓ Updated regularly with the latest information</li>
              <li>✓ Free from medical jargon and complex terminology</li>
            </ul>
          </div>
        </section>

        {/* Disclaimer Note */}
        <section className="mb-12">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 p-6 rounded-r-lg">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Important Note
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              The information on DailyLifeCare is for educational purposes only
              and should not replace professional medical advice. Always consult
              with a qualified healthcare provider for medical concerns.
            </p>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Have Questions or Suggestions?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            We'd love to hear from you! Your feedback helps us improve and serve
            you better.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200"
          >
            Contact Us
          </a>
        </section>
      </div>
    </div>
  );
}
