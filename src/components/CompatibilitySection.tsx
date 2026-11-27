import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { APK_DOWNLOAD_URL, PLATFORMS } from '../data/fabtokData';

function PlatformIcon({ id, active }: { id: string; active: boolean }) {
  const colorClass = active ? 'text-[#08090D]' : 'text-[#A1A1AE]';

  if (id === 'android') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className={`h-7 w-7 ${colorClass}`} aria-hidden="true" focusable="false">
        <path d="M17.523 15.341a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Zm-11.046 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Zm11.404-6.02 1.997-3.459a.416.416 0 1 0-.72-.416L17.136 8.95a12.163 12.163 0 0 0-5.136-1.1c-1.85 0-3.6.39-5.136 1.1L4.842 5.446a.416.416 0 1 0-.72.416l1.997 3.459C2.688 11.186.343 14.658 0 18.76h24c-.344-4.102-2.689-7.574-6.119-9.439Z" />
      </svg>
    );
  }

  if (id === 'windows') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={`h-6 w-6 ${colorClass}`} aria-hidden="true" focusable="false">
        <path d="M3 5.3L10.4 4.3V11.3H3V5.3ZM11.6 4.1L21 2.8V11.3H11.6V4.1ZM3 12.6H10.4V19.6L3 18.6V12.6ZM11.6 12.6H21V21.1L11.6 19.8V12.6Z" />
      </svg>
    );
  }

  if (id === 'macos' || id === 'ios') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={`h-6 w-6 ${colorClass}`} aria-hidden="true" focusable="false">
        <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
      </svg>
    );
  }

  // Linux terminal / shield emblem
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={`h-6 w-6 ${colorClass}`} aria-hidden="true" focusable="false">
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M8 10L11 12.5L8 15" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 15H16" strokeLinecap="round" />
    </svg>
  );
}

interface CompatibilitySectionProps {
  onOpenInstallGuide: () => void;
}

export function CompatibilitySection({ onOpenInstallGuide }: CompatibilitySectionProps) {
  return (
    <section id="compatibility" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#917BFF]">
            Compatibility
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.65rem]">
            Made for Your Android Experience
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AE]">
            Get started with FabTok VPN on your Android device.
          </p>
        </div>

        {/* Horizontal Platform Row */}
        <div className="mt-14 flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-5 sm:overflow-visible sm:pb-0">
          {PLATFORMS.map((platform) => {
            const isAvailable = platform.status === 'available';

            if (isAvailable) {
              return (
                <a
                  key={platform.id}
                  href={APK_DOWNLOAD_URL}
                  rel="noopener noreferrer"
                  className="group flex min-w-[145px] flex-1 flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-[#B29AFF] to-[#917BFF] px-5 py-7 text-center text-[#08090D] ring-1 ring-white/25 transition-transform duration-150 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <PlatformIcon id={platform.id} active />
                  <span className="mt-3.5 text-base font-bold">{platform.name}</span>
                  <span className="mt-1 text-xs font-semibold text-[#08090D]/80">
                    {platform.statusLabel}
                  </span>
                </a>
              );
            }

            return (
              <div
                key={platform.id}
                className="flex min-w-[145px] flex-1 flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[#191A22]/85 px-5 py-7 text-center opacity-80"
              >
                <PlatformIcon id={platform.id} active={false} />
                <span className="mt-3.5 text-base font-semibold text-white/90">
                  {platform.name}
                </span>
                <span className="mt-1 text-xs font-medium text-[#696A78]">
                  Future Availability
                </span>
              </div>
            );
          })}
        </div>

        {/* CTA Below Cards */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={APK_DOWNLOAD_URL}
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-white/[0.14] bg-[#191A22] px-6 text-sm font-semibold text-white transition-colors hover:border-[#917BFF]/60 hover:bg-[#1F202A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#917BFF]"
          >
            <Download className="h-4 w-4 text-[#B29AFF]" aria-hidden="true" />
            <span>Download Android App</span>
            <ArrowRight className="h-4 w-4 text-[#A1A1AE]" aria-hidden="true" />
          </a>

          <a
            href="/install"
            onClick={(e) => {
              e.preventDefault();
              onOpenInstallGuide();
            }}
            className="text-sm font-medium text-[#A1A1AE] underline decoration-white/20 underline-offset-4 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#917BFF] rounded-sm"
          >
            View Android installation guide
          </a>
        </div>
      </div>
    </section>
  );
}
