import React, { useEffect } from 'react';
import { Map, ArrowRight, FileCode } from 'lucide-react';
import { BLOG_SUMMARIES, type BlogCluster } from '../data/blogData';
import { applyPageSeo } from '../utils/seoMeta';

interface SitemapPageRouteProps {
  onNavigate: (path: string) => void;
}

const CORE_PAGES = [
  { path: '/', label: 'Home — FabTok VPN for Android' },
  { path: '/about', label: 'About FabTok VPN' },
  { path: '/install', label: 'Android APK Download & Installation Guide' },
  { path: '/faq', label: 'Frequently Asked Questions' },
  { path: '/blog', label: 'Blog & Creator Guides' },
  { path: '/contact', label: 'Contact Support' },
  { path: '/privacy', label: 'Privacy Policy' },
  { path: '/terms', label: 'Terms of Service' },
  { path: '/refund', label: 'Refund Policy' },
];

const CLUSTERS: BlogCluster[] = [
  'TikTok Research',
  'VPN for Creators',
  'TikTok Strategy',
  'Android VPN',
];

export function SitemapPageRoute({ onNavigate }: SitemapPageRouteProps) {
  useEffect(() => {
    applyPageSeo({
      title: 'Sitemap | FabTok VPN',
      description:
        'Browse all pages and creator research guides on FabTok VPN, or access the XML sitemap for search engines.',
      path: '/sitemap',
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
          <span className="text-[#917BFF]" aria-current="page">
            Sitemap
          </span>
        </nav>

        {/* Header */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#917BFF]/30 bg-[#917BFF]/10 px-3.5 py-1.5 text-xs font-semibold text-[#B29AFF]">
              <Map className="h-3.5 w-3.5" aria-hidden="true" />
              Site Directory
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              FabTok VPN Sitemap
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AE]">
              Complete directory of all main pages and creator guides published on fabtokvpn.com.
            </p>
          </div>

          <a
            href="/sitemap.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/[0.12] bg-[#191A22] px-4 py-2.5 text-xs font-semibold text-[#B29AFF] transition-colors hover:border-[#917BFF]/50 hover:text-white"
          >
            <FileCode className="h-4 w-4" aria-hidden="true" />
            <span>XML Sitemap</span>
          </a>
        </div>

        {/* Core Pages */}
        <section aria-labelledby="core-pages-heading" className="mt-12">
          <h2 id="core-pages-heading" className="text-xl font-bold text-white">
            Main Pages
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_PAGES.map((page) => (
              <li key={page.path}>
                <a
                  href={page.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(page.path);
                  }}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#191A22] px-4 py-3.5 text-sm font-medium text-[#D0D0DB] transition-colors hover:border-[#917BFF]/45 hover:text-white"
                >
                  <span>{page.label}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#917BFF]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Blog Clusters */}
        <div className="mt-12 space-y-10">
          {CLUSTERS.map((cluster) => {
            const posts = BLOG_SUMMARIES.filter((p) => p.cluster === cluster);
            return (
              <section key={cluster} className="rounded-2xl border border-white/[0.08] bg-[#191A22] p-6 sm:p-8">
                <h2 className="text-lg font-bold text-white">
                  {cluster}{' '}
                  <span className="ml-1.5 font-mono text-xs font-semibold text-[#55C8FF]">
                    ({posts.length})
                  </span>
                </h2>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {posts.map((post) => (
                    <li key={post.slug}>
                      <a
                        href={`/blog/${post.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/blog/${post.slug}`);
                        }}
                        className="inline-flex items-start gap-2 text-sm text-[#A1A1AE] transition-colors hover:text-[#B29AFF]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#917BFF]" aria-hidden="true" />
                        <span>{post.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
