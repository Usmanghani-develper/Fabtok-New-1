import React from 'react';
import { Globe, ShieldCheck } from 'lucide-react';
import type { VpnLocationItem } from '../data/fabtokData';
import { PhoneMockup } from './PhoneMockup';

interface AppExperienceSectionProps {
  selectedLocationId: VpnLocationItem['id'];
  onSelectLocation: (id: VpnLocationItem['id']) => void;
  isConnected: boolean;
  onToggleConnect: () => void;
  elapsedSeconds: number;
}

export function AppExperienceSection({
  selectedLocationId,
  onSelectLocation,
  isConnected,
  onToggleConnect,
  elapsedSeconds,
}: AppExperienceSectionProps) {
  return (
    <section id="how-it-works" className="relative overflow-hidden py-20 sm:py-28">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[860px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(145,123,255,0.1)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#917BFF]">
            App Experience
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.65rem]">
            Elevate Your Online Experience
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AE]">
            Discover a straightforward VPN experience with a clean interface and simple location selection.
          </p>
        </div>

        {/* Two-Column Showcase */}
        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-12">
          {/* Left Showcase: Connection Dashboard */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="relative mx-auto flex w-full max-w-[380px] items-center justify-center py-4 lg:mx-0">
              {/* Orbital Arc Ring */}
              <svg
                width="380"
                height="420"
                viewBox="0 0 380 420"
                fill="none"
                aria-hidden="true"
                focusable="false"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <path
                  d="M26 240C40 335 125 396 226 392C302 389 354 345 366 290"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>

              <PhoneMockup
                mode="connection"
                selectedLocationId={selectedLocationId}
                onSelectLocation={onSelectLocation}
                isConnected={isConnected}
                onToggleConnect={onToggleConnect}
                elapsedSeconds={elapsedSeconds}
              />

              {/* Floating Circular Icon */}
              <div
                aria-hidden="true"
                className="absolute bottom-14 right-2 sm:right-0 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-[#191A22] text-[#B29AFF] ring-4 ring-[#917BFF]/15"
              >
                <ShieldCheck className="h-6 w-6" strokeWidth={2} />
              </div>
            </div>

            <div className="mt-8 max-w-md text-center lg:pl-6 lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#55C8FF]">
                Simple Connection
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
                Stay Connected Easily
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AE]">
                Choose a supported location and manage your VPN connection from one clean Android interface.
              </p>
            </div>
          </div>

          {/* Right Showcase: Location Selection */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="relative mx-auto flex w-full max-w-[380px] items-center justify-center py-4 lg:mx-0">
              {/* Orbital Arc Ring */}
              <svg
                width="380"
                height="420"
                viewBox="0 0 380 420"
                fill="none"
                aria-hidden="true"
                focusable="false"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <path
                  d="M20 265C52 355 138 398 232 390C308 384 352 338 364 282"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>

              <PhoneMockup
                mode="locations"
                selectedLocationId={selectedLocationId}
                onSelectLocation={onSelectLocation}
              />

              {/* Floating Circular Icon */}
              <div
                aria-hidden="true"
                className="absolute bottom-14 right-2 sm:right-0 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-[#191A22] text-[#55C8FF] ring-4 ring-[#55C8FF]/15"
              >
                <Globe className="h-6 w-6" strokeWidth={2} />
              </div>
            </div>

            <div className="mt-8 max-w-md text-center lg:pl-6 lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#55C8FF]">
                Location Selection
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
                Explore Supported Locations
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AE]">
                Select USA or UK from the available server locations and view their connection status.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-[#696A78]">
          Illustrative Android application mockups shown above. Actual connection status is displayed inside the installed Android app.
        </p>
      </div>
    </section>
  );
}
