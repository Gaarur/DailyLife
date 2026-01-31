import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Calendar } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/lib/utils";
import categories from "@/data/categories.json";

interface ArticleCardProps {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  featuredImage: string;
  readTime: number;
  publishedAt: string;
}

export function ArticleCard({
  slug,
  title,
  excerpt,
  category,
  featuredImage,
  readTime,
  publishedAt,
}: ArticleCardProps) {
  const categoryData = categories.find((cat) => cat.slug === category);

  return (
    <Link href={`/blog/${slug}`}>
      <Card hover className="h-full cursor-pointer group overflow-hidden">
        {/* Featured Image */}
        <div className="relative w-full h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
          <Image
            src={featuredImage}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {categoryData && (
            <div className="absolute top-3 left-3">
              <span
                className={`px-3 py-1 text-xs font-semibold text-white rounded-full bg-gradient-to-r ${categoryData.color}`}
              >
                {categoryData.name}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
            {excerpt}
          </p>

          {/* Meta Information */}
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{formatDate(publishedAt)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{readTime} min read</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
