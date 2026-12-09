/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import type { InfoModalType, VpnLocationItem } from './data/fabtokData';
import { applyPageSeo } from './utils/seoMeta';

// Home components (kept in initial bundle for fast LCP and zero CLS on landing page)
import { HeroSection } from './components/HeroSection';
import { TrustStrip } from './components/TrustStrip';
import { FeaturesSection } from './components/FeaturesSection';
import { AppExperienceSection } from './components/AppExperienceSection';
import { LocationsSection } from './components/LocationsSection';
import { CompatibilitySection } from './components/CompatibilitySection';
import { DownloadBanner } from './components/DownloadBanner';
import { FAQSection } from './components/FAQSection';

// Route-level code splitting for secondary pages and optional modal
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const FaqPageRoute = lazy(() =>
  import('./pages/FaqPageRoute').then((m) => ({ default: m.FaqPageRoute }))
);
const PrivacyPageRoute = lazy(() =>
  import('./pages/PrivacyPageRoute').then((m) => ({ default: m.PrivacyPageRoute }))
);
const TermsPageRoute = lazy(() =>
  import('./pages/TermsPageRoute').then((m) => ({ default: m.TermsPageRoute }))
);
const RefundPageRoute = lazy(() =>
  import('./pages/RefundPageRoute').then((m) => ({ default: m.RefundPageRoute }))
);
const InstallPageRoute = lazy(() =>
  import('./pages/InstallPageRoute').then((m) => ({ default: m.InstallPageRoute }))
);
const BlogListingPage = lazy(() =>
  import('./pages/BlogListingPage').then((m) => ({ default: m.BlogListingPage }))
);
const BlogPostPage = lazy(() =>
  import('./pages/BlogPostPage').then((m) => ({ default: m.BlogPostPage }))
);
const SitemapPageRoute = lazy(() =>
  import('./pages/SitemapPageRoute').then((m) => ({ default: m.SitemapPageRoute }))
);
const InfoModal = lazy(() =>
  import('./components/InfoModal').then((m) => ({ default: m.InfoModal }))
);

function normalizePathname(raw: string): string {
  if (!raw || raw === '/') return '/';
  const cleaned = raw.replace(/\/+$/, '');
  return cleaned || '/';
}

function PageLoadingFallback() {
  return (
    <div className="min-h-[60vh] bg-[#08090D]" aria-busy="true" aria-live="polite" />
  );
}

function NotFoundView({ onNavigate }: { onNavigate: (path: string) => void }) {
  useEffect(() => {
    applyPageSeo({
      title: 'Page Not Found | FabTok VPN',
      description: 'The page you requested could not be found. Return to the FabTok VPN homepage.',
      path: window.location.pathname || '/404',
      noindex: true,
    });
  }, []);

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 py-24 text-center">
      <div className="w-full rounded-3xl border border-white/[0.08] bg-[#191A22] p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#917BFF]">
          Error 404
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AE]">
          The page or resource you are looking for does not exist or has been moved.
        </p>
        <div className="mt-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-[#917BFF] to-[#B29AFF] px-6 text-sm font-semibold text-[#08090D] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B29AFF]"
          >
            Return to FabTok VPN Home
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePathname(window.location.pathname)
  );
  const [selectedLocationId, setSelectedLocationId] = useState<VpnLocationItem['id']>('usa');
  const [isConnected, setIsConnected] = useState<boolean>(true);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(4815);
  const [activeModal, setActiveModal] = useState<InfoModalType>(null);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (currentPath === '/') {
      applyPageSeo({
        title: 'FabTok VPN | USA & UK VPN for Content Creators',
        description:
          'Explore USA and UK VPN locations with FabTok VPN, an Android VPN designed for content creators researching international content.',
        path: '/',
      });
    }
  }, [currentPath]);

  const navigateTo = useCallback((path: string) => {
    const normalized = normalizePathname(path);
    window.history.pushState({}, '', normalized);
    setCurrentPath(normalized);
    window.scrollTo(0, 0);
  }, []);

  const handleToggleConnect = useCallback(() => {
    setIsConnected((prev) => {
      const next = !prev;
      setElapsedSeconds(next ? 4815 : 0);
      return next;
    });
  }, []);

  const handleFooterModal = useCallback(
    (type: Exclude<InfoModalType, null>) => {
      if (type === 'install-guide') navigateTo('/install');
      else if (type === 'support') navigateTo('/contact');
      else if (type === 'privacy') navigateTo('/privacy');
      else if (type === 'terms') navigateTo('/terms');
      else if (type === 'refund') navigateTo('/refund');
    },
    [navigateTo]
  );

  const renderPage = () => {
    if (currentPath === '/blog') {
      return (
        <Suspense fallback={<PageLoadingFallback />}>
          <BlogListingPage onNavigate={navigateTo} />
        </Suspense>
      );
    }
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '');
      return (
        <Suspense fallback={<PageLoadingFallback />}>
          <BlogPostPage slug={slug} onNavigate={navigateTo} />
        </Suspense>
      );
    }

    switch (currentPath) {
      case '/':
        return (
          <>
            <HeroSection
              selectedLocationId={selectedLocationId}
              onSelectLocation={setSelectedLocationId}
              isConnected={isConnected}
              onToggleConnect={handleToggleConnect}
              elapsedSeconds={elapsedSeconds}
            />
            <TrustStrip />
            <FeaturesSection />
            <AppExperienceSection
              selectedLocationId={selectedLocationId}
              onSelectLocation={setSelectedLocationId}
              isConnected={isConnected}
              onToggleConnect={handleToggleConnect}
              elapsedSeconds={elapsedSeconds}
            />
            <LocationsSection
              selectedLocationId={selectedLocationId}
              onSelectLocation={setSelectedLocationId}
            />
            <CompatibilitySection onOpenInstallGuide={() => navigateTo('/install')} />
            <DownloadBanner selectedLocationId={selectedLocationId} />
            <FAQSection onOpenSupport={() => navigateTo('/contact')} />
          </>
        );
      case '/about':
        return (
          <Suspense fallback={<PageLoadingFallback />}>
            <AboutPage onNavigate={navigateTo} />
          </Suspense>
        );
      case '/contact':
        return (
          <Suspense fallback={<PageLoadingFallback />}>
            <ContactPage onNavigate={navigateTo} />
          </Suspense>
        );
      case '/faq':
        return (
          <Suspense fallback={<PageLoadingFallback />}>
            <FaqPageRoute onNavigate={navigateTo} />
          </Suspense>
        );
      case '/privacy':
        return (
          <Suspense fallback={<PageLoadingFallback />}>
            <PrivacyPageRoute onNavigate={navigateTo} />
          </Suspense>
        );
      case '/terms':
        return (
          <Suspense fallback={<PageLoadingFallback />}>
            <TermsPageRoute onNavigate={navigateTo} />
          </Suspense>
        );
      case '/refund':
        return (
          <Suspense fallback={<PageLoadingFallback />}>
            <RefundPageRoute onNavigate={navigateTo} />
          </Suspense>
        );
      case '/install':
        return (
          <Suspense fallback={<PageLoadingFallback />}>
            <InstallPageRoute onNavigate={navigateTo} />
          </Suspense>
        );
      case '/sitemap':
        return (
          <Suspense fallback={<PageLoadingFallback />}>
            <SitemapPageRoute onNavigate={navigateTo} />
          </Suspense>
        );
      default:
        return <NotFoundView onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#08090D] text-white">
      <Navbar currentPath={currentPath} onNavigate={navigateTo} />

      <main className={currentPath === '/' ? '' : 'pt-14 sm:pt-16'}>{renderPage()}</main>

      <Footer onOpenModal={handleFooterModal} onNavigate={navigateTo} />

      {activeModal && (
        <Suspense fallback={null}>
          <InfoModal modalType={activeModal} onClose={() => setActiveModal(null)} />
        </Suspense>
      )}
    </div>
  );
}
