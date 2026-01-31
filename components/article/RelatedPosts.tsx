import React from "react";
import { ArticleCard } from "@/components/ArticleCard";
import { Article } from "@/data/articles";

interface RelatedPostsProps {
  articles: Article[];
}

export function RelatedPosts({ articles }: RelatedPostsProps) {
  if (articles.length === 0) return null;

  return (
    <section className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Related Articles
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
    </section>
  );
}
