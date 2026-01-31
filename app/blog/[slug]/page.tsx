import Image from "next/image";
import { notFound } from "next/navigation";
import { User, Calendar, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TableOfContents } from "@/components/article/TableOfContents";
import { RelatedPosts } from "@/components/article/RelatedPosts";
import { InArticleAd } from "@/components/AdSense/AdUnit";
import { generateMetadata as genMeta } from "@/lib/metadata";
import {
  generateArticleSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
} from "@/lib/schema";
import { formatDate, slugify } from "@/lib/utils";
import articles, { getArticleBySlug, getRelatedArticles } from "@/data/articles";
import categories from "@/data/categories.json";

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  
  if (!article) {
    return {};
  }

  return genMeta({
    title: article.title,
    description: article.metaDescription,
    image: article.featuredImage,
    keywords: article.tags,
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://dailylifecare.com"}/blog/${article.slug}`,
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const categoryData = categories.find((cat) => cat.slug === article.category);
  const relatedArticles = getRelatedArticles(article.slug, article.category);

  // Extract headings for table of contents
  const headings = article.content
    .filter((item) => item.type === "heading")
    .map((item, index) => ({
      id: slugify(item.text || `heading-${index}`),
      text: item.text || "",
      level: item.level || 2,
    }));

  // Breadcrumb items
  const breadcrumbItems = [
    { name: "Blog", href: "/blog" },
    ...(categoryData ? [{ name: categoryData.name, href: `/category/${categoryData.slug}` }] : []),
    { name: article.title, href: `/blog/${article.slug}` },
  ];

  const articleUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "https://dailylifecare.com"}/blog/${article.slug}`;

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateArticleSchema(article, articleUrl)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbItems.map((item) => ({
            name: item.name,
            url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://dailylifecare.com"}${item.href}`,
          })))),
        }}
      />
      {article.faqs && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateFAQSchema(article.faqs)),
          }}
        />
      )}

      <article className="py-8 bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-8">
              {/* Article Header */}
              <header className="mb-8">
                {categoryData && (
                  <div className="mb-4">
                    <span
                      className={`inline-block px-4 py-1.5 text-sm font-semibold text-white rounded-full bg-gradient-to-r ${categoryData.color}`}
                    >
                      {categoryData.name}
                    </span>
                  </div>
                )}

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                  {article.title}
                </h1>

                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <time dateTime={article.publishedAt}>
                      {formatDate(article.publishedAt)}
                    </time>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{article.readTime} min read</span>
                  </div>
                </div>
              </header>

              {/* Featured Image */}
              <div className="relative w-full h-[400px] mb-8 rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-700">
                <Image
                  src={article.featuredImage}
                  alt={article.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Ad - Top of Article */}
              <InArticleAd className="mb-8" />

              {/* Article Content */}
              <div className="prose prose-lg dark:prose-invert max-w-none">
                {article.content.map((block, index) => {
                  const headingId = block.type === "heading" && block.text
                    ? slugify(block.text)
                    : undefined;

                  switch (block.type) {
                    case "heading":
                      if (block.level === 2) {
                        return (
                          <h2
                            key={index}
                            id={headingId}
                            className="scroll-mt-20 text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-12 mb-4"
                          >
                            {block.text}
                          </h2>
                        );
                      } else if (block.level === 3) {
                        return (
                          <h3
                            key={index}
                            id={headingId}
                            className="scroll-mt-20 text-xl md:text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-3"
                          >
                            {block.text}
                          </h3>
                        );
                      }
                      return null;

                    case "paragraph":
                      return (
                        <p
                          key={index}
                          className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed"
                        >
                          {block.text}
                        </p>
                      );

                    case "list":
                      return (
                        <ul
                          key={index}
                          className="list-disc list-inside space-y-2 mb-6 text-gray-700 dark:text-gray-300"
                        >
                          {block.items?.map((item, i) => (
                            <li key={i} className="leading-relaxed">
                              {item}
                            </li>
                          ))}
                        </ul>
                      );

                    case "image":
                      return (
                        <div key={index} className="my-8">
                          <div className="relative w-full h-[300px] rounded-lg overflow-hidden">
                            <Image
                              src={block.src || "/images/placeholder.jpg"}
                              alt={block.alt || "Article image"}
                              fill
                              className="object-cover"
                            />
                          </div>
                          {block.alt && (
                            <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-2">
                              {block.alt}
                            </p>
                          )}
                        </div>
                      );

                    default:
                      return null;
                  }
                })}
              </div>

              {/* Ad - End of Article */}
              <InArticleAd className="mt-12 mb-8" />

              {/* FAQ Section */}
              {article.faqs && article.faqs.length > 0 && (
                <section className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-6">
                    {article.faqs.map((faq, index) => (
                      <div
                        key={index}
                        className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6"
                      >
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                          {faq.question}
                        </h3>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Tags */}
              {article.tags && article.tags.length > 0 && (
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Posts */}
              <RelatedPosts articles={relatedArticles} />
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              {headings.length > 0 && <TableOfContents headings={headings} />}
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}
