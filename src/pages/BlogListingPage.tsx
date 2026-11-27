import React, { useEffect } from 'react';
import { Sparkles, Calendar, Clock, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';
import { OptimizedImage } from '../components/OptimizedImage';
import { applyPageSeo } from '../utils/seoMeta';

interface BlogListingPageProps {
  onNavigate: (path: string) => void;
}

export function BlogListingPage({ onNavigate }: BlogListingPageProps) {
  useEffect(() => {
    applyPageSeo({
      title: 'Blog & Creator Guides | FabTok VPN',
      description:
        'Read FabTok VPN articles and practical guides on Android VPN setup, USA and UK locations, and international content research workflows.',
      path: '/blog',
    });
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-[#A1A1AE]">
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
          <span className="text-[#917BFF]" aria-current="page">Blog</span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#917BFF]/30 bg-[#917BFF]/10 px-3.5 py-1.5 text-xs font-semibold text-[#B29AFF]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Creator Insights & Guides
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            FabTok VPN Blog
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#A1A1AE]">
            Articles and guides regarding Android VPN usage, USA and UK network locations, and research workflows.
          </p>
        </div>

        {/* Article Grid */}
        <div className="mt-12 space-y-6">
          {BLOG_POSTS.map((post, index) => (
            <article
              key={post.slug}
              className="group rounded-2xl border border-white/[0.08] bg-[#191A22] p-6 sm:p-8 transition-all hover:border-[#917BFF]/40"
            >
              {post.coverImage && (
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="mb-6 block overflow-hidden rounded-xl border border-white/[0.06]"
                >
                  <OptimizedImage
                    {...post.coverImage}
                    priority={index === 0}
                    sizes="(max-width: 768px) 100vw, 900px"
                    className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </a>
              )}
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

              <h2 className="mt-3 text-2xl font-bold text-white group-hover:text-[#B29AFF] transition-colors">
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                >
                  {post.title}
                </a>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AE]">{post.description}</p>

              <div className="mt-6">
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#B29AFF] group-hover:underline"
                >
                  Read Article
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
