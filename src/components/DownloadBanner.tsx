import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import {
  APK_DOWNLOAD_URL,
  INSTALL_STEPS,
  type VpnLocationItem,
} from '../data/fabtokData';
import { PhoneMockup } from './PhoneMockup';

interface DownloadBannerProps {
  selectedLocationId: VpnLocationItem['id'];
}

export function DownloadBanner({ selectedLocationId }: DownloadBannerProps) {
  return (
    <section id="download" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Large Rounded Purple-to-Blue Gradient Banner */}
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#6C52E6] via-[#5E5CE6] to-[#2F9BE0] p-8 border border-white/10 sm:p-12 lg:p-14">
          {/* Subtle Ambient Highlights */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-80 w-80 bg-[radial-gradient(circle,rgba(255,255,255,0.14)_0%,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090D]/30 via-transparent to-transparent"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Phone Mockup */}
            <div className="flex justify-center lg:col-span-5">
              <div className="relative lg:-my-6">
                <PhoneMockup
                  mode="connection"
                  selectedLocationId={selectedLocationId}
                  isConnected
                  elapsedSeconds={4815}
                  interactive={false}
                  className="ring-1 ring-white/15"
                />
              </div>
            </div>

            {/* Right Copy & CTA */}
            <div className="text-center lg:col-span-7 lg:text-left">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/85">
                Get Started
              </p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.65rem]">
                Your Next Content Research Workflow Starts Here
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/95 lg:mx-0">
                Download FabTok VPN for Android and explore supported USA and UK VPN locations.
              </p>

              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start sm:justify-center">
                <a
                  href={APK_DOWNLOAD_URL}
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-full bg-white px-7 text-sm font-bold text-[#08090D] transition-all duration-150 hover:bg-white/95 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#08090D]"
                >
                  <Download className="h-4 w-4 text-[#7055FF]" aria-hidden="true" />
                  <span>Download FabTok APK</span>
                  <ArrowRight className="h-4 w-4 text-[#7055FF]" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-5 text-xs font-semibold text-white/85">
                Android Application · USA &amp; UK Locations
              </p>
            </div>
          </div>
        </div>

        {/* Concise Android APK Installation Guide */}
        <div
          id="install-guide"
          className="mt-12 rounded-2xl border border-white/[0.08] bg-[#101116] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.06] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#917BFF]">
                Installation Guide
              </p>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl">
                How to Install FabTok VPN on Android
              </h3>
            </div>
            <a
              href={APK_DOWNLOAD_URL}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start text-sm font-semibold text-[#B29AFF] transition-colors hover:text-white sm:self-auto"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Direct APK v1.0.0</span>
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {INSTALL_STEPS.map((step) => (
              <div key={step.stepNumber} className="space-y-2">
                <div className="font-mono text-xs font-semibold text-[#55C8FF]">
                  {step.stepNumber}
                </div>
                <h4 className="text-base font-bold text-white">{step.title}</h4>
                <p className="text-sm leading-relaxed text-[#A1A1AE]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
