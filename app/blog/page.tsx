import { ArticleCard } from "@/components/ArticleCard";
import { generateMetadata } from "@/lib/metadata";
import { getAllArticles } from "@/data/articles";

export const metadata = generateMetadata({
  title: "Blog - Health & Wellness Articles",
  description:
    "Browse our comprehensive collection of health and wellness articles covering hair care, skin care, nutrition, mental health, fitness, and lifestyle tips.",
});

export default function BlogPage() {
  const articles = getAllArticles();

  return (
    <div className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Health & Wellness Blog
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Discover expert articles on daily health problems, natural remedies,
            and wellness tips tailored for Indian users.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              slug={article.slug}
              title={article.title}
              excerpt={article.excerpt}
              category={article.category}
              featuredImage={article.featuredImage}
              readTime={article.readTime}
              publishedAt={article.publishedAt}
            />
          ))}
        </div>

        {articles.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">
              No articles found. Check back soon for new content!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
