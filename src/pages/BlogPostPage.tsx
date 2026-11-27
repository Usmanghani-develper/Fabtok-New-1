import React, { useEffect } from 'react';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';
import { OptimizedImage } from '../components/OptimizedImage';
import {
  DEFAULT_SOCIAL_IMAGE,
  DEFAULT_SOCIAL_IMAGE_ALT,
  SITE_ORIGIN,
  applyPageSeo,
} from '../utils/seoMeta';

interface BlogPostPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function BlogPostPage({ slug, onNavigate }: BlogPostPageProps) {
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  useEffect(() => {
    if (post) {
      applyPageSeo({
        title: `${post.title} | FabTok VPN Blog`,
        description: post.description,
        path: `/blog/${post.slug}`,
        ogType: 'article',
        image: post.coverImage ? post.coverImage.src : DEFAULT_SOCIAL_IMAGE,
        imageAlt: post.coverImage ? post.coverImage.alt : DEFAULT_SOCIAL_IMAGE_ALT,
      });
    } else {
      applyPageSeo({
        title: 'Article Not Found | FabTok VPN',
        description: 'The requested FabTok VPN blog article could not be found.',
        path: `/blog/${slug}`,
        noindex: true,
      });
    }
    window.scrollTo(0, 0);
  }, [post, slug]);

  if (!post) {
    return (
      <div className="py-24 text-center px-4">
        <h1 className="text-2xl font-bold text-white">Article Not Found</h1>
        <p className="mt-2 text-sm text-[#A1A1AE]">The requested article does not exist.</p>
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/blog');
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#917BFF] px-5 py-3 text-sm font-bold text-white"
        >
          Return to Blog
        </a>
      </div>
    );
  }

  const relatedPosts = BLOG_POSTS.filter(
    (p) => p.slug !== post.slug && (post.relatedSlugs?.includes(p.slug) || true)
  ).slice(0, 2);

  const articleImageUrl = post.coverImage
    ? new URL(post.coverImage.src, `${SITE_ORIGIN}/`).href
    : DEFAULT_SOCIAL_IMAGE;

  const articleSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: articleImageUrl,
    datePublished: post.publishedDate,
    dateModified: post.publishedDate,
    publisher: {
      '@type': 'Organization',
      name: 'FabTok VPN',
      url: `${SITE_ORIGIN}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_ORIGIN}/images/fabtok-vpn-logo.png`,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_ORIGIN}/blog/${post.slug}`,
    },
  };

  if (post.author) {
    articleSchema.author = {
      '@type': 'Person',
      name: post.author,
    };
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_ORIGIN}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${SITE_ORIGIN}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `${SITE_ORIGIN}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <article className="py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="mx-auto max-w-[800px] px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Back */}
        <div className="mb-8 flex items-center justify-between text-sm text-[#A1A1AE]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-white transition-colors"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/blog');
              }}
              className="hover:text-white transition-colors"
            >
              Blog
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#917BFF] truncate max-w-[200px]" aria-current="page">
              {post.title}
            </span>
          </nav>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Blog
          </a>
        </div>

        {/* Article Header */}
        <header>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#A1A1AE]">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#917BFF]" aria-hidden="true" />
              <time dateTime={post.publishedDate}>{post.publishedDate}</time>
            </span>
            <span aria-hidden="true">•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#917BFF]" aria-hidden="true" />
              {post.readTime}
            </span>
            {post.author && (
              <>
                <span aria-hidden="true">•</span>
                <span>By {post.author}</span>
              </>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#A1A1AE]">{post.description}</p>

          {post.coverImage && (
            <figure className="mt-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#191A22]">
              <OptimizedImage
                {...post.coverImage}
                priority
                sizes="(max-width: 840px) 100vw, 800px"
                className="h-auto w-full object-cover"
              />
              {post.coverImage.caption && (
                <figcaption className="border-t border-white/[0.06] px-4 py-3 text-xs text-[#A1A1AE]">
                  {post.coverImage.caption}
                </figcaption>
              )}
            </figure>
          )}
        </header>

        {/* Article Content */}
        <div className="mt-12 space-y-10 text-[#A1A1AE]">
          {post.sections.map((sec, idx) => (
            <section key={idx} className="space-y-4">
              {sec.heading && (
                <h2 className="text-2xl font-bold text-white tracking-tight pt-4">{sec.heading}</h2>
              )}
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-base leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.image && (
                <figure className="mt-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#191A22]">
                  <OptimizedImage
                    {...sec.image}
                    priority={false}
                    sizes="(max-width: 840px) 100vw, 800px"
                    className="h-auto w-full object-cover"
                  />
                  {sec.image.caption && (
                    <figcaption className="border-t border-white/[0.06] px-4 py-3 text-xs text-[#A1A1AE]">
                      {sec.image.caption}
                    </figcaption>
                  )}
                </figure>
              )}
            </section>
          ))}
        </div>

        {/* Internal Links Callout */}
        <aside className="mt-16 rounded-2xl border border-white/[0.08] bg-[#191A22] p-6 sm:p-8">
          <h2 className="text-lg font-bold text-white">Explore FabTok VPN</h2>
          <p className="mt-2 text-sm text-[#A1A1AE]">
            Ready to explore supported USA and UK network locations? Check out our installation guide or download the official Android APK.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href="/install"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/install');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#917BFF] px-5 py-3 text-sm font-bold text-white transition-all hover:bg-[#8165ff]"
            >
              Installation Guide
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-bold text-white transition-all hover:bg-white/[0.08]"
            >
              Contact Support
            </a>
          </div>
        </aside>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="mt-16 border-t border-white/[0.08] pt-12">
            <h2 className="text-xl font-bold text-white">Related Articles</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {relatedPosts.map((rel) => (
                <a
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${rel.slug}`);
                  }}
                  className="block rounded-2xl border border-white/[0.08] bg-[#191A22] p-6 transition-all hover:border-[#917BFF]/40"
                >
                  <time dateTime={rel.publishedDate} className="text-xs text-[#917BFF]">
                    {rel.publishedDate}
                  </time>
                  <h3 className="mt-2 text-lg font-bold text-white line-clamp-2">{rel.title}</h3>
                  <p className="mt-2 text-xs text-[#A1A1AE] line-clamp-2">{rel.description}</p>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
