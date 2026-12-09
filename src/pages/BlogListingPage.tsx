import React, { useEffect, useMemo, useState } from 'react';
import { Sparkles, Calendar, Clock, ArrowRight, Search, X } from 'lucide-react';
import { BLOG_SUMMARIES, type BlogCluster } from '../data/blogData';
import { OptimizedImage } from '../components/OptimizedImage';
import { applyPageSeo } from '../utils/seoMeta';

interface BlogListingPageProps {
  onNavigate: (path: string) => void;
}

const CLUSTERS: Array<'All' | BlogCluster> = [
  'All',
  'TikTok Research',
  'VPN for Creators',
  'TikTok Strategy',
  'Android VPN',
];

export function BlogListingPage({ onNavigate }: BlogListingPageProps) {
  const [selectedCluster, setSelectedCluster] = useState<'All' | BlogCluster>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    applyPageSeo({
      title: 'Blog & Creator Guides | FabTok VPN',
      description:
        'Read 26 practical FabTok VPN guides on TikTok trend research in the USA and UK, Android VPN setup, creator workflows, and international content strategy.',
      path: '/blog',
    });
    window.scrollTo(0, 0);
  }, []);

  const clusterCounts = useMemo(() => {
    const counts: Record<string, number> = { All: BLOG_SUMMARIES.length };
    for (const post of BLOG_SUMMARIES) {
      counts[post.cluster] = (counts[post.cluster] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return BLOG_SUMMARIES.filter((post) => {
      const matchesCluster =
        selectedCluster === 'All' || post.cluster === selectedCluster;
      if (!matchesCluster) return false;
      if (!query) return true;
      return (
        post.title.toLowerCase().includes(query) ||
        post.description.toLowerCase().includes(query) ||
        post.cluster.toLowerCase().includes(query)
      );
    });
  }, [selectedCluster, searchQuery]);

  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1080px] px-4 sm:px-6 lg:px-8">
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
          <span className="text-[#917BFF]" aria-current="page">
            Blog
          </span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#917BFF]/30 bg-[#917BFF]/10 px-3.5 py-1.5 text-xs font-semibold text-[#B29AFF]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Creator Insights &amp; Guides ({BLOG_SUMMARIES.length})
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            FabTok VPN Blog
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#A1A1AE]">
            Practical playbooks on researching USA and UK TikTok trends, analyzing international
            niches, and setting up a fast, reliable Android VPN workflow.
          </p>
        </div>

        {/* Category Filters & Search */}
        <div className="mt-10 flex flex-col gap-4 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter articles by topic"
            className="flex flex-wrap items-center gap-2"
          >
            {CLUSTERS.map((cluster) => {
              const isActive = selectedCluster === cluster;
              return (
                <button
                  key={cluster}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCluster(cluster)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#917BFF] ${
                    isActive
                      ? 'border-[#917BFF]/60 bg-[#917BFF]/20 text-white'
                      : 'border-white/[0.08] bg-[#191A22] text-[#A1A1AE] hover:border-white/[0.18] hover:text-white'
                  }`}
                >
                  <span>{cluster}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      isActive ? 'text-[#B29AFF]' : 'text-[#737380]'
                    }`}
                  >
                    {clusterCounts[cluster] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737380]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides..."
              aria-label="Search blog articles"
              className="h-10 w-full rounded-xl border border-white/[0.1] bg-[#191A22] pl-9 pr-9 text-sm text-white placeholder-[#737380] transition-colors focus:border-[#917BFF]/60 focus:outline-none focus:ring-2 focus:ring-[#917BFF]/30"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#A1A1AE] hover:text-white"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Article Grid */}
        {filteredPosts.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-white/[0.08] bg-[#191A22] p-10 text-center">
            <p className="text-base font-semibold text-white">
              No guides matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-[#A1A1AE]">
              Try clearing your search or switching back to all topic categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCluster('All');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex items-center rounded-xl bg-[#917BFF] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#8165ff]"
            >
              Show All {BLOG_SUMMARIES.length} Guides
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredPosts.map((post, index) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#191A22] p-6 sm:p-7 transition-all hover:border-[#917BFF]/45"
              >
                <div>
                  {post.coverImage && (
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/blog/${post.slug}`);
                      }}
                      className="mb-5 block overflow-hidden rounded-xl border border-white/[0.06]"
                    >
                      <OptimizedImage
                        {...post.coverImage}
                        priority={index === 0}
                        sizes="(max-width: 768px) 100vw, 500px"
                        className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </a>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold uppercase tracking-[0.12em] text-[#55C8FF]">
                      {post.cluster}
                    </span>
                    <span className="font-medium text-[#A1A1AE]">{post.formatLabel}</span>
                  </div>

                  <h2 className="mt-3 text-xl font-bold leading-snug text-white group-hover:text-[#B29AFF] transition-colors">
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

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AE] line-clamp-3">
                    {post.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs text-[#A1A1AE]">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#917BFF]" aria-hidden="true" />
                      <time dateTime={post.publishedDate}>{post.publishedDate}</time>
                    </span>
                    <span aria-hidden="true">•</span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#917BFF]" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>

                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#B29AFF] group-hover:underline"
                  >
                    Read
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
