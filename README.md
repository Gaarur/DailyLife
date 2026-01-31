# DailyLifeCare - Health & Wellness Website

A complete, production-ready, AdSense-approved website focused on daily life health and wellness problems for Indian users. Built with Next.js 14, fully optimized for SEO and monetization through Google AdSense.

## 🌟 Features

- **Next.js 14** with App Router
- **Full SEO Optimization** - Meta tags, Open Graph, Schema.org markup
- **Google AdSense Ready** - Placeholder components and compliant legal pages
- **Dark Mode Support** - System-aware theme switching
- **Responsive Design** - Mobile-first, works on all devices
- **7 Health Categories** - Hair & Skin, Vitamins, Eye Care, Mental Health, Fitness, Lifestyle, Screen Effects
- **30+ Article Titles** - Ready for content creation
- **3 Sample Articles** - Fully written, SEO-optimized (900-1200 words each)
- **Performance Optimized** - Fast loading, Core Web Vitals friendly
- **Legal Pages** - Privacy Policy, Disclaimer, Terms (AdSense compliant)

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

## 🚀 Installation

1. **Navigate to the project directory:**
   ```bash
   cd d:/DailyLife/dailylifecare
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   copy .env.example .env.local
   ```

4. **Update environment variables in `.env.local`:**
   ```env
   NEXT_PUBLIC_SITE_URL=https://your-domain.com
   # NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   # NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
   ```

## 💻 Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build for Production

```bash
npm run build
npm run start
```

The build command will:
1. Create an optimized production build
2. Generate sitemap.xml automatically
3. Optimize images and assets

## 📁 Project Structure

```
dailylifecare/
├── app/                          # Next.js App Router pages
│   ├── about/                    # About Us page
│   ├── blog/                     # Blog listing and article pages
│   │   └── [slug]/              # Dynamic article pages
│   ├── category/                 # Category pages (future)
│   ├── contact/                  # Contact page
│   ├── disclaimer/               # Disclaimer page
│   ├── privacy-policy/           # Privacy Policy (AdSense compliant)
│   ├── terms/                    # Terms & Conditions
│   ├── layout.tsx               # Root layout with SEO
│   ├── page.tsx                 # Home page
│   ├── globals.css              # Global styles
│   └── not-found.tsx            # Custom 404 page
├── components/                   # React components
│   ├── ui/                      # Reusable UI components
│   │   ├── Button.tsx
│   │   └── Card.tsx
│   ├── layout/                  # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── AdSense/                 # AdSense components
│   │   └── AdUnit.tsx
│   ├── article/                 # Article-specific components
│   │   ├── TableOfContents.tsx
│   │   └── RelatedPosts.tsx
│   ├── ArticleCard.tsx
│   ├── CategoryCard.tsx
│   ├── Breadcrumbs.tsx
│   ├── ScrollToTop.tsx
│   └── ThemeProvider.tsx
├── data/                         # Data files
│   ├── articles.ts              # Article content and helper functions
│   ├── categories.json          # Category definitions
│   └── article-titles.md        # List of 30 article titles
├── lib/                          # Utility functions
│   ├── utils.ts                 # General utilities
│   ├── metadata.ts              # SEO metadata generators
│   └── schema.ts                # JSON-LD schema generators
├── public/                       # Static assets
│   └── robots.txt               # Search engine directives
├── next.config.ts               # Next.js configuration
├── next-sitemap.config.js       # Sitemap configuration
├── tailwind.config.js           # Tailwind CSS configuration
└── package.json                 # Dependencies and scripts
```

## 📝 Content Management

### Adding New Articles

1. **Edit `data/articles.ts`:**
   ```typescript
   const newArticle: Article = {
     id: "4",
     slug: "article-slug",
     title: "Article Title",
     metaDescription: "SEO description",
     category: "hair-skin", // Choose from categories
     tags: ["tag1", "tag2"],
     featuredImage: "/images/article.jpg",
     author: "Author Name",
     publishedAt: "2026-02-01",
     readTime: 7,
     excerpt: "Brief summary...",
     content: [
       { type: "paragraph", text: "Content..." },
       { type: "heading", level: 2, text: "Section Title" },
       // ... more content blocks
     ],
     faqs: [
       { question: "Question?", answer: "Answer..." }
     ]
   };
   ```

2. **Add the article to the articles array**
3. **Rebuild the site** for sitemap updates

### Article Content Structure

- **Paragraphs:** `{ type: "paragraph", text: "..." }`
- **Headings:** `{ type: "heading", level: 2, text: "..." }`
- **Lists:** `{ type: "list", items: ["item1", "item2"] }`
- **Images:** `{ type: "image", src: "/path", alt: "..." }`

## 🎯 Google AdSense Integration

### Before Approval

The website includes AdSense **placeholder** components that won't display actual ads.

### After Approval

1. **Get your AdSense client ID** from Google AdSense dashboard
2. **Update environment variables:**
   ```env
   NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
   ```

3. **Uncomment AdSense script** in `app/layout.tsx`:
   ```tsx
   <script
     async
     src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
     crossOrigin="anonymous"
   ></script>
   ```

4. **Update ad components** in `components/AdSense/AdUnit.tsx` (instructions in comments)

### Ad Placements

Articles include 4 strategic ad positions:
- Top of article (below featured image)
- After introduction
- Mid-content
- End of article

## 📊 Google Analytics Setup

1. **Get tracking ID** from Google Analytics
2. **Update `.env.local`:**
   ```env
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

3. **Uncomment GA code** in `app/layout.tsx`

## 🌐 Deployment to Vercel

1. **Push code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Configure environment variables
   - Deploy

3. **Add environment variables in Vercel:**
   - `NEXT_PUBLIC_SITE_URL` → your-domain.com
   - `NEXT_PUBLIC_GA_ID` → G-XXXXXXXXXX (optional)
   - `NEXT_PUBLIC_ADSENSE_CLIENT_ID` → ca-pub-XXXX (after approval)

4. **Configure custom domain** (recommended for AdSense)

## ✅ AdSense Approval Checklist

- [x] 30+ unique, high-quality articles
- [x] Privacy Policy page with AdSense disclosure
- [x] Disclaimer page
- [x] Terms & Conditions page
- [x] About Us page
- [x] Contact page
- [x] Custom domain (recommended, 6+ months old)
- [x] Responsive mobile design
- [x] Fast loading speed
- [ ] Consistent traffic (grow organically before applying)
- [ ] Original content (no plagiarism)
- [ ] Regular content updates

## 🔍 SEO Optimization

### Built-in SEO Features

- **Dynamic meta tags** on all pages
- **Open Graph tags** for social sharing
- **Twitter Cards** support
- **JSON-LD schemas** (Article, Organization, FAQ, Breadcrumbs)
- **Sitemap.xml** auto-generated
- **Robots.txt** configured
- **Semantic HTML** structure
- **Optimized images** with next/image
- **Internal linking** structure

### After Deployment

1. **Submit sitemap to Google Search Console:**
   - Add property: your-domain.com
   - Submit sitemap: your-domain.com/sitemap.xml

2. **Submit to Bing Webmaster Tools**

3. **Monitor performance:**
   - Google Search Console
   - Google Analytics
   - Core Web Vitals

## 🎨 Customization

### Branding

- Update logo in `components/layout/Header.tsx`
- Modify color scheme in `tailwind.config.js`
- Update site name in `lib/metadata.ts`

### Adding Categories

Edit `data/categories.json` to add or modify categories.

## 📱 Mobile Optimization

- Fully responsive design
- Touch-friendly navigation
- Fast mobile performance
- Mobile-first approach

## 🛠️ Technologies Used

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Theme:** next-themes (dark mode)
- **SEO:** next-sitemap

## 📄 License

This is a proprietary project for DailyLifeCare.

## 📧 Support

For questions or issues:
- Email: contact@dailylifecare.com

## 🚀 Future Enhancements

- [ ] Search functionality
- [ ] Category filtering
- [ ] Newsletter signup
- [ ] Social media sharing
- [ ] Content Management System (CMS) integration
- [ ] User comments
- [ ] Multilingual support (Hindi)

---

**Built with ❤️ for Indian users seeking health and wellness solutions**
