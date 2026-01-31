import React from "react";
import Link from "next/link";
import {
  Sparkles,
  Pill,
  Eye,
  Brain,
  Dumbbell,
  Moon,
  Smartphone,
  LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  Pill,
  Eye,
  Brain,
  Dumbbell,
  Moon,
  Smartphone,
};

interface CategoryCardProps {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  articleCount?: number;
}

export function CategoryCard({
  name,
  slug,
  description,
  icon,
  color,
  articleCount = 0,
}: CategoryCardProps) {
  const IconComponent = iconMap[icon] || Sparkles;

  return (
    <Link href={`/category/${slug}`}>
      <Card hover className="h-full cursor-pointer group">
        <div className="p-6">
          <div
            className={cn(
              "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200",
              color
            )}
          >
            <IconComponent className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            {description}
          </p>
          {articleCount > 0 && (
            <p className="text-xs text-gray-500 dark:text-gray-500">
              {articleCount} {articleCount === 1 ? "article" : "articles"}
            </p>
          )}
        </div>
      </Card>
    </Link>
  );
}
