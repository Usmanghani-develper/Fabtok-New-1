import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { APK_DOWNLOAD_URL, type VpnLocationItem } from '../data/fabtokData';
import { PhoneMockup } from './PhoneMockup';

interface HeroSectionProps {
  selectedLocationId: VpnLocationItem['id'];
  onSelectLocation: (id: VpnLocationItem['id']) => void;
  isConnected: boolean;
  onToggleConnect: () => void;
  elapsedSeconds: number;
}

export function HeroSection({
  selectedLocationId,
  onSelectLocation,
  isConnected,
  onToggleConnect,
  elapsedSeconds,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="bg-hero-cosmos relative overflow-x-clip pb-16 pt-24 sm:pb-24 sm:pt-28 lg:pb-28 lg:pt-32"
    >
      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#917BFF]">
              Your Creator VPN
            </p>

            <h1 className="mt-4 text-balance text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-[3.35rem] lg:text-[3.75rem]">
              Stay{' '}
              <span className="bg-gradient-to-r from-[#917BFF] to-[#B29AFF] bg-clip-text text-transparent">
                Private
              </span>{' '}
              and Explore{' '}
              <span className="bg-gradient-to-r from-[#917BFF] to-[#B29AFF] bg-clip-text text-transparent">
                Worldwide
              </span>{' '}
              Content
            </h1>

            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-[#A1A1AE] sm:text-lg">
              Explore international content, research trends, and connect through supported USA and UK VPN locations with FabTok VPN.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={APK_DOWNLOAD_URL}
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-full bg-gradient-to-r from-[#917BFF] to-[#B29AFF] px-7 text-sm font-semibold text-[#08090D] ring-1 ring-[#B29AFF]/50 transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B29AFF]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download APK</span>
              </a>

              <a
                href="#features"
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-white/[0.12] bg-[#191A22]/80 px-7 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#917BFF]/50 hover:bg-[#191A22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#917BFF]"
              >
                <span>Explore Features</span>
                <ArrowRight className="h-4 w-4 text-[#B29AFF]" aria-hidden="true" />
              </a>
            </div>

            {/* Clean Unboxed Metadata */}
            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#A1A1AE]">
              <span>Android App</span>
              <span aria-hidden="true" className="text-[#696A78]">
                |
              </span>
              <span>USA &amp; UK Locations</span>
              <span aria-hidden="true" className="text-[#696A78]">
                |
              </span>
              <span>Simple Setup</span>
            </div>
          </div>

          {/* Right Visual: Diagonally Positioned Smartphone Mockup */}
          <div className="relative flex items-center justify-center lg:col-span-6">
            {/* Dark Surface Pedestal & Purple Ambient Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(145,123,255,0.22)_0%,rgba(85,200,255,0.08)_45%,transparent_72%)]"
            />

            <div className="relative z-10 py-4 sm:py-6 -rotate-[11deg] transition-transform duration-300 hover:-translate-y-1.5">
              <PhoneMockup
                mode="connection"
                selectedLocationId={selectedLocationId}
                onSelectLocation={onSelectLocation}
                isConnected={isConnected}
                onToggleConnect={onToggleConnect}
                elapsedSeconds={elapsedSeconds}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
