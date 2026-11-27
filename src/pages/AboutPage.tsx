import React, { useEffect } from 'react';
import { Smartphone, Globe, Sparkles, ArrowRight } from 'lucide-react';
import { APK_DOWNLOAD_URL } from '../data/fabtokData';
import { applyPageSeo } from '../utils/seoMeta';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  useEffect(() => {
    applyPageSeo({
      title: 'About FabTok VPN | USA & UK VPN for Creators',
      description:
        'Learn about FabTok VPN, an Android VPN built for content creators and researchers exploring supported USA and UK network locations.',
      path: '/about',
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
          <span className="text-[#917BFF]" aria-current="page">About</span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#917BFF]/30 bg-[#917BFF]/10 px-3.5 py-1.5 text-xs font-semibold text-[#B29AFF]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            About FabTok VPN
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Designed for International Content Research & Digital Workflows
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#A1A1AE]">
            FabTok VPN is an Android application built specifically for content creators, marketers, and digital researchers who need reliable access to supported USA and UK network locations.
          </p>
        </div>

        {/* Content Body */}
        <div className="mt-12 space-y-12 text-[#A1A1AE]">
          <section className="rounded-2xl border border-white/[0.08] bg-[#191A22] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-white">Our Purpose & Focus</h2>
            <p className="mt-3 leading-relaxed">
              In today's interconnected digital landscape, researching international trends, reviewing regional content formats, and analyzing overseas audience perspectives requires dependable tools. FabTok VPN provides straightforward connection options through dedicated USA and UK VPN endpoints on compatible Android devices.
            </p>
          </section>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.08] bg-[#191A22] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#917BFF]/15 text-[#917BFF]" aria-hidden="true">
                <Smartphone className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">Android Optimized</h3>
              <p className="mt-2 text-sm leading-relaxed">
                Built from the ground up for Android mobile devices. Download the official APK and connect in seconds with an intuitive, distraction-free interface.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#191A22] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#917BFF]/15 text-[#917BFF]" aria-hidden="true">
                <Globe className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">USA & UK Locations</h3>
              <p className="mt-2 text-sm leading-relaxed">
                Choose between optimized server nodes in the United States and the United Kingdom to support your research workflows.
              </p>
            </div>
          </div>

          <section className="rounded-2xl border border-white/[0.08] bg-[#191A22] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-white">Important Operational Transparency</h2>
            <p className="mt-3 leading-relaxed">
              We believe in honest software positioning. FabTok VPN facilitates secure and reliable connections to USA and UK network locations. However, FabTok VPN does not guarantee changes to how TikTok, Instagram, YouTube, or any other third-party platform determines audience location, reach, algorithmic recommendations, or account distribution. Platform visibility depends on numerous independent factors.
            </p>
          </section>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#917BFF] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#917BFF]/25 transition-all hover:bg-[#8165ff]"
            >
              Download Android APK
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/[0.08]"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
