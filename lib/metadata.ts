import { Metadata } from "next";

const siteConfig = {
  name: "DailyLifeCare",
  description:
    "Your trusted source for daily health and wellness solutions. Expert advice on hair & skin care, nutrition, mental health, fitness, and lifestyle tips for Indian users.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://dailylifecare.com",
  ogImage: "/og-image.jpg",
  keywords: [
    "daily health tips",
    "wellness India",
    "hair care tips",
    "skin care solutions",
    "vitamin deficiency",
    "mental health",
    "fitness tips",
    "home remedies",
    "lifestyle advice",
    "health solutions India",
  ],
};

export function generateMetadata({
  title,
  description,
  image,
  keywords,
  url,
  noIndex = false,
}: {
  title?: string;
  description?: string;
  image?: string;
  keywords?: string[];
  url?: string;
  noIndex?: boolean;
}): Metadata {
  const metaTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
  const metaDescription = description || siteConfig.description;
  const metaImage = image || siteConfig.ogImage;
  const metaUrl = url || siteConfig.url;
  const metaKeywords = keywords
    ? [...siteConfig.keywords, ...keywords]
    : siteConfig.keywords;

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: metaKeywords,
    authors: [{ name: "DailyLifeCare Team" }],
    creator: "DailyLifeCare",
    publisher: "DailyLifeCare",
    ...(noIndex && { robots: "noindex, nofollow" }),
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: metaUrl,
      title: metaTitle,
      description: metaDescription,
      siteName: siteConfig.name,
      images: [
        {
          url: metaImage,
          width: 1200,
          height: 630,
          alt: metaTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [metaImage],
      creator: "@dailylifecare",
    },
    alternates: {
      canonical: metaUrl,
    },
  };
}

export { siteConfig };
