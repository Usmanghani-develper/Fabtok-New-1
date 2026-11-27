import React from 'react';
import { Globe } from 'lucide-react';
import type { VpnLocationItem } from '../data/fabtokData';
import { PhoneMockup } from './PhoneMockup';

interface LocationsSectionProps {
  selectedLocationId: VpnLocationItem['id'];
  onSelectLocation: (id: VpnLocationItem['id']) => void;
}

const LOCATION_METRICS = [
  { value: '2', label: 'Supported Countries' },
  { value: 'Android', label: 'Available Platform' },
  { value: 'Creator', label: 'Focused Experience' },
];

export function LocationsSection({
  selectedLocationId,
  onSelectLocation,
}: LocationsSectionProps) {
  return (
    <section id="locations" className="relative overflow-hidden bg-[#08090D] py-24 sm:py-32">
      {/* Subtle Cosmic World-Map Dotted Horizon Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 mx-auto h-[620px] max-w-[1440px] overflow-hidden"
      >
        <div className="absolute left-1/2 top-0 h-[520px] w-[960px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_50%_30%,rgba(145,123,255,0.22)_0%,rgba(85,200,255,0.08)_42%,transparent_72%)]" />
        <svg
          width="1200"
          height="520"
          viewBox="0 0 1200 520"
          fill="none"
          className="h-full w-full opacity-70"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="horizonArcGrad" x1="150" y1="220" x2="1050" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#917BFF" stopOpacity="0" />
              <stop offset="30%" stopColor="#917BFF" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#55C8FF" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#B29AFF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#917BFF" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="globeSphereShade" cx="50%" cy="15%" r="65%">
              <stop offset="0%" stopColor="#917BFF" stopOpacity="0.16" />
              <stop offset="55%" stopColor="#101116" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#08090D" stopOpacity="1" />
            </radialGradient>
            <pattern id="dottedGlobe" width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.15" fill="rgba(255,255,255,0.13)" />
            </pattern>
          </defs>

          {/* Curved Planetary Horizon */}
          <ellipse cx="600" cy="490" rx="640" ry="370" fill="url(#globeSphereShade)" />
          <ellipse cx="600" cy="490" rx="640" ry="370" fill="url(#dottedGlobe)" opacity="0.65" />
          <path
            d="M40 315C200 185 395 120 600 120C805 120 1000 185 1160 315"
            stroke="url(#horizonArcGrad)"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#55C8FF]">
            Supported Locations
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem]">
            Connect Through Supported Locations
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AE]">
            Choose from the available VPN locations designed for international content research.
          </p>
        </div>

        {/* Center Phone Mockup + Floating Globe Icon */}
        <div className="relative mx-auto mt-14 flex max-w-[360px] items-center justify-center">
          <PhoneMockup
            mode="locations"
            selectedLocationId={selectedLocationId}
            onSelectLocation={onSelectLocation}
          />

          {/* Floating Globe Ornament */}
          <div
            aria-hidden="true"
            className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 sm:flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-[#191A22] text-[#55C8FF] ring-4 ring-[#55C8FF]/15"
          >
            <Globe className="h-6 w-6" strokeWidth={2} />
          </div>
        </div>

        {/* Three Informational Metrics Below Phone */}
        <div className="mx-auto mt-14 grid max-w-2xl grid-cols-1 gap-8 border-t border-white/[0.08] pt-10 text-center sm:grid-cols-3">
          {LOCATION_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col items-center">
              <div className="text-3xl font-extrabold tracking-tight text-white tabular-nums sm:text-4xl">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-[#A1A1AE]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
