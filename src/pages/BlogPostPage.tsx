import React, { useEffect } from 'react';
import { Calendar, Clock, ArrowLeft, CheckCircle2, HelpCircle } from 'lucide-react';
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

const MARKDOWN_LINK_RE = /\[([^\]]+)\]\(([^)]+)\)/g;

function renderRichText(text: string, onNavigate: (path: string) => void): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const regex = new RegExp(MARKDOWN_LINK_RE);

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2];
    const isInternal = href.startsWith('/');
    parts.push(
      <a
        key={`${match.index}-${href}`}
        href={href}
        onClick={
          isInternal
            ? (e) => {
                e.preventDefault();
                onNavigate(href);
              }
            : undefined
        }
        target={isInternal ? undefined : '_blank'}
        rel={isInternal ? undefined : 'noopener noreferrer'}
        className="font-medium text-[#B29AFF] underline decoration-[#917BFF]/50 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
      >
        {label}
      </a>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : text;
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

  const explicitRelated = post.relatedSlugs
    ? BLOG_POSTS.filter((p) => p.slug !== post.slug && post.relatedSlugs!.includes(p.slug))
    : [];
  const sameClusterFallback = BLOG_POSTS.filter(
    (p) =>
      p.slug !== post.slug &&
      p.cluster === post.cluster &&
      !explicitRelated.some((r) => r.slug === p.slug)
  );
  const relatedPosts = [...explicitRelated, ...sameClusterFallback].slice(0, 3);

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
    articleSection: post.cluster,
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

  const faqSchema =
    post.faqs && post.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: post.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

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
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Back */}
        <div className="mb-8 flex items-center justify-between gap-4 text-sm text-[#A1A1AE]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 min-w-0">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-white transition-colors shrink-0"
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
              className="hover:text-white transition-colors shrink-0"
            >
              Blog
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#917BFF] truncate" aria-current="page">
              {post.title}
            </span>
          </nav>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="hidden sm:inline-flex shrink-0 items-center gap-1.5 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Blog
          </a>
        </div>

        {/* Article Header */}
        <header>
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#A1A1AE]">
            <span className="font-semibold uppercase tracking-[0.12em] text-[#55C8FF]">
              {post.cluster}
            </span>
            <span aria-hidden="true">•</span>
            <span>{post.formatLabel}</span>
            <span aria-hidden="true">•</span>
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

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] leading-[1.15]">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#A1A1AE]">{post.description}</p>

          {post.introParagraphs && post.introParagraphs.length > 0 && (
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#D0D0DB]">
              {post.introParagraphs.map((para, idx) => (
                <p key={idx}>{renderRichText(para, onNavigate)}</p>
              ))}
            </div>
          )}

          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <section
              aria-labelledby="key-takeaways-heading"
              className="mt-8 rounded-2xl border border-[#917BFF]/30 bg-gradient-to-br from-[#191A22] to-[#111218] p-6 sm:p-7"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-[#917BFF]" aria-hidden="true" />
                <h2 id="key-takeaways-heading" className="text-base font-bold text-white">
                  Key Takeaways
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#D0D0DB]">
                {post.keyTakeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#55C8FF]"
                    />
                    <span>{renderRichText(item, onNavigate)}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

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
        <div className="mt-10 space-y-10 text-[#C6C6D2]">
          {post.sections.map((sec, idx) => (
            <section key={idx} className="space-y-4">
              {sec.heading && (
                <h2 className="pt-2 text-2xl font-bold tracking-tight text-white">
                  {sec.heading}
                </h2>
              )}

              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-base leading-relaxed text-[#B6B6C4]">
                  {renderRichText(p, onNavigate)}
                </p>
              ))}

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="space-y-2.5 pl-1 text-base leading-relaxed text-[#B6B6C4]">
                  {sec.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#917BFF]"
                      />
                      <span>{renderRichText(bullet, onNavigate)}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.numbered && sec.numbered.length > 0 && (
                <ol className="space-y-3 pl-1 text-base leading-relaxed text-[#B6B6C4]">
                  {sec.numbered.map((step, nIdx) => (
                    <li key={nIdx} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#917BFF]/15 font-mono text-xs font-bold text-[#B29AFF]">
                        {nIdx + 1}
                      </span>
                      <span>{renderRichText(step, onNavigate)}</span>
                    </li>
                  ))}
                </ol>
              )}

              {sec.afterParagraphs &&
                sec.afterParagraphs.map((ap, apIdx) => (
                  <p key={apIdx} className="text-base leading-relaxed text-[#B6B6C4]">
                    {renderRichText(ap, onNavigate)}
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

        {/* Frequently Asked Questions */}
        {post.faqs && post.faqs.length > 0 && (
          <section
            aria-labelledby="article-faq-heading"
            className="mt-14 border-t border-white/[0.08] pt-10"
          >
            <div className="flex items-center gap-2.5">
              <HelpCircle className="h-5 w-5 text-[#55C8FF]" aria-hidden="true" />
              <h2 id="article-faq-heading" className="text-2xl font-bold tracking-tight text-white">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="mt-6 space-y-4">
              {post.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/[0.08] bg-[#191A22] p-5 sm:p-6"
                >
                  <h3 className="text-base font-bold text-white">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AE]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Internal Links Callout */}
        <aside className="mt-14 rounded-2xl border border-white/[0.08] bg-[#191A22] p-6 sm:p-8">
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
          <section className="mt-14 border-t border-white/[0.08] pt-12">
            <h2 className="text-xl font-bold text-white">Related Articles</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {relatedPosts.map((rel) => (
                <a
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${rel.slug}`);
                  }}
                  className="block rounded-2xl border border-white/[0.08] bg-[#191A22] p-5 transition-all hover:border-[#917BFF]/45"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#55C8FF]">
                    {rel.cluster}
                  </span>
                  <h3 className="mt-2 text-base font-bold leading-snug text-white line-clamp-2">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AE] line-clamp-2">
                    {rel.description}
                  </p>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
