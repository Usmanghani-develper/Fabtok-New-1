import React, { useEffect } from 'react';
import { Sparkles, Download, ShieldCheck } from 'lucide-react';
import { APK_DOWNLOAD_URL, INSTALL_STEPS } from '../data/fabtokData';
import { applyPageSeo } from '../utils/seoMeta';

interface InstallPageRouteProps {
  onNavigate: (path: string) => void;
}

export function InstallPageRoute({ onNavigate }: InstallPageRouteProps) {
  useEffect(() => {
    applyPageSeo({
      title: 'Android APK Download & Install Guide | FabTok VPN',
      description:
        'Follow step-by-step instructions to download and install the official FabTok VPN Android APK and connect to USA or UK locations.',
      path: '/install',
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
          <span className="text-[#917BFF]" aria-current="page">Android Installation Guide</span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#917BFF]/30 bg-[#917BFF]/10 px-3.5 py-1.5 text-xs font-semibold text-[#B29AFF]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Setup Guide
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Android Download & Installation Guide
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#A1A1AE]">
            Follow these simple steps to download the official FabTok VPN v1.0.0 APK and connect to USA or UK locations on your Android device.
          </p>
        </div>

        {/* Download Callout */}
        <section
          aria-labelledby="official-apk-heading"
          className="mt-10 rounded-2xl border border-[#917BFF]/40 bg-gradient-to-br from-[#191A22] to-[#12131A] p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-lg bg-[#917BFF]/15 px-3 py-1 text-xs font-semibold text-[#B29AFF]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Verified Official Release
              </div>
              <h2 id="official-apk-heading" className="mt-3 text-2xl font-bold text-white">
                FabTok VPN v1.0.0 APK
              </h2>
              <p className="mt-1 text-sm text-[#A1A1AE]">Direct download from GitHub Releases.</p>
            </div>
            <a
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download official FabTok VPN v1.0.0 Android APK from GitHub Releases"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#917BFF] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#917BFF]/25 transition-all hover:bg-[#8165ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B29AFF]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download APK Now
            </a>
          </div>
        </section>

        {/* Steps Grid */}
        <section aria-labelledby="install-steps-heading" className="mt-12">
          <h2 id="install-steps-heading" className="text-2xl font-bold tracking-tight text-white">
            Step-by-Step Installation Instructions
          </h2>
          <ol className="mt-6 space-y-6">
            {INSTALL_STEPS.map((step) => (
              <li key={step.stepNumber} className="rounded-2xl border border-white/[0.08] bg-[#191A22] p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#917BFF]/15 text-lg font-bold text-[#B29AFF]"
                  >
                    {step.stepNumber}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AE]">{step.description}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Support Footer */}
        <div className="mt-12 text-center">
          <p className="text-sm text-[#A1A1AE]">
            Need assistance during installation?{' '}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="font-semibold text-[#B29AFF] underline hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#917BFF] rounded-sm"
            >
              Contact Support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
