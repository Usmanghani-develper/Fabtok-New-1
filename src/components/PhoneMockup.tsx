import React, { useState } from 'react';
import {
  ChevronRight,
  Compass,
  Globe,
  Home,
  Power,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { SUPPORTED_LOCATIONS, type VpnLocationItem } from '../data/fabtokData';
import { filterLocations, formatConnectionTimer, resolveLocationPreview } from '../utils/vpnPreview';
import { FabTokLogo, UkFlagIcon, UsaFlagIcon } from './FabTokLogo';

interface PhoneMockupProps {
  mode: 'connection' | 'locations';
  selectedLocationId: VpnLocationItem['id'];
  onSelectLocation?: (id: VpnLocationItem['id']) => void;
  isConnected?: boolean;
  onToggleConnect?: () => void;
  elapsedSeconds?: number;
  className?: string;
  interactive?: boolean;
}

export function PhoneMockup({
  mode,
  selectedLocationId,
  onSelectLocation,
  isConnected = true,
  onToggleConnect,
  elapsedSeconds = 4815,
  className = '',
  interactive = true,
}: PhoneMockupProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const activeLocation = resolveLocationPreview(selectedLocationId);
  const visibleLocations = filterLocations(searchQuery, SUPPORTED_LOCATIONS);

  return (
    <div
      className={`relative mx-auto w-[276px] sm:w-[296px] rounded-[42px] bg-gradient-to-b from-[#2A2B37] via-[#171821] to-[#111218] p-[9px] border border-white/10 ${className}`}
    >
      {/* Inner Screen */}
      <div className="relative flex h-[548px] sm:h-[572px] w-full flex-col justify-between overflow-hidden rounded-[34px] bg-[#0B0C12] px-4 pb-4 pt-3 text-white border border-white/[0.06]">
        {/* Ambient Screen Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 bg-[radial-gradient(circle,rgba(145,123,255,0.24)_0%,transparent_70%)]"
        />

        {/* Android/Phone Status Bar + Notch */}
        <div className="relative z-10 flex items-center justify-between px-2 pt-0.5 text-[11px] font-medium text-[#A1A1AE]">
          <span className="tabular-nums">9:41</span>
          <div className="h-5 w-20 rounded-full bg-[#050508] border border-white/[0.06]" aria-hidden="true" />
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="h-1.5 w-3 rounded-sm bg-white/70" />
            <span className="h-2.5 w-4 rounded-[3px] border border-white/60 p-[1.5px]">
              <span className="block h-full w-full rounded-[1px] bg-white/80" />
            </span>
          </div>
        </div>

        {mode === 'connection' ? (
          <div className="relative z-10 flex flex-1 flex-col justify-between py-3">
            {/* App Top Bar */}
            <div className="flex items-center justify-between px-1">
              <FabTokLogo size="sm" />
              <span className="text-[10px] font-medium tracking-wide text-[#A1A1AE]">
                Android UI
              </span>
            </div>

            {/* Connection Status & Timer */}
            <div className="mt-2 text-center">
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B29AFF]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#55C8FF]" aria-hidden="true" />
                <span>{isConnected ? 'Preview Connected' : 'Ready to Connect'}</span>
              </p>
              <div className="mt-1 font-mono text-[32px] font-semibold tracking-tight text-white tabular-nums">
                {isConnected ? formatConnectionTimer(elapsedSeconds) : '00:00:00'}
              </div>
              <p className="mt-0.5 text-[11px] text-[#696A78]">
                {activeLocation.country} · Illustrative preview
              </p>
            </div>

            {/* Central Glowing Power Dial */}
            <div className="relative my-2 flex items-center justify-center">
              <div
                aria-hidden="true"
                className={`absolute h-44 w-44 rounded-full border transition-all duration-300 ${
                  isConnected
                    ? 'border-[#917BFF]/25 bg-[#917BFF]/[0.06] scale-100'
                    : 'border-white/[0.06] bg-white/[0.02] scale-95'
                }`}
              />
              <div
                aria-hidden="true"
                className={`absolute h-32 w-32 rounded-full border transition-all duration-300 ${
                  isConnected ? 'border-[#B29AFF]/40' : 'border-white/[0.08]'
                }`}
              />
              {interactive ? (
                <button
                  type="button"
                  onClick={onToggleConnect}
                  aria-label={isConnected ? 'Disconnect preview VPN' : 'Connect preview VPN'}
                  className={`relative z-10 flex h-24 w-24 items-center justify-center rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B29AFF] ${
                    isConnected
                      ? 'bg-gradient-to-b from-[#B29AFF] to-[#917BFF] text-[#08090D] ring-4 ring-[#917BFF]/20 hover:brightness-105'
                      : 'bg-[#191A22] text-white border border-white/15 hover:border-[#917BFF]/50'
                  }`}
                >
                  <Power className="h-9 w-9" strokeWidth={2.2} />
                </button>
              ) : (
                <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-b from-[#B29AFF] to-[#917BFF] text-[#08090D] ring-4 ring-[#917BFF]/20">
                  <Power className="h-9 w-9" strokeWidth={2.2} />
                </div>
              )}
            </div>

            {/* Selected Location Card */}
            <div className="space-y-2">
              {interactive && onSelectLocation ? (
                <button
                  type="button"
                  onClick={() =>
                    onSelectLocation(selectedLocationId === 'usa' ? 'uk' : 'usa')
                  }
                  className="flex w-full items-center justify-between rounded-2xl border border-white/[0.08] bg-[#191A22] px-3.5 py-3 text-left transition-colors hover:border-[#917BFF]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#917BFF]"
                  aria-label={`Switch preview location from ${activeLocation.country}`}
                >
                  <div className="flex items-center gap-3">
                    {activeLocation.id === 'usa' ? (
                      <UsaFlagIcon className="h-7 w-7" />
                    ) : (
                      <UkFlagIcon className="h-7 w-7" />
                    )}
                    <div>
                      <div className="text-xs font-semibold text-white">
                        {activeLocation.country}
                      </div>
                      <div className="text-[11px] text-[#A1A1AE]">
                        {activeLocation.subtitle} · Switch
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-[#A1A1AE]" aria-hidden="true" />
                </button>
              ) : (
                <div className="flex w-full items-center justify-between rounded-2xl border border-white/[0.08] bg-[#191A22] px-3.5 py-3">
                  <div className="flex items-center gap-3">
                    {activeLocation.id === 'usa' ? (
                      <UsaFlagIcon className="h-7 w-7" />
                    ) : (
                      <UkFlagIcon className="h-7 w-7" />
                    )}
                    <div>
                      <div className="text-xs font-semibold text-white">
                        {activeLocation.country}
                      </div>
                      <div className="text-[11px] text-[#A1A1AE]">
                        {activeLocation.subtitle}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-[#A1A1AE]" aria-hidden="true" />
                </div>
              )}
            </div>

            {/* Bottom In-App Nav */}
            <div className="mt-2 flex items-center justify-around border-t border-white/[0.06] pt-2.5 text-[10px] text-[#696A78]">
              <span className="flex flex-col items-center gap-1 text-[#B29AFF]">
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>Home</span>
              </span>
              <span className="flex flex-col items-center gap-1">
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>Locations</span>
              </span>
              <span className="flex flex-col items-center gap-1">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Workflow</span>
              </span>
            </div>
          </div>
        ) : (
          <div className="relative z-10 flex flex-1 flex-col justify-between py-3">
            {/* Location Picker Top */}
            <div>
              <div className="flex items-center justify-between px-1">
                <span className="text-sm font-semibold text-white">Supported Locations</span>
                <span className="text-[10px] font-medium text-[#A1A1AE]">USA · UK</span>
              </div>

              {/* Search Input inside Phone */}
              <div className="relative mt-3">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#696A78]"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search USA or UK"
                  aria-label="Filter supported locations in app preview"
                  className="w-full rounded-xl border border-white/[0.08] bg-[#16171F] py-2 pl-8 pr-3 text-xs text-white placeholder-[#696A78] focus:border-[#917BFF]/60 focus:outline-none"
                />
              </div>

              {/* Location Cards */}
              <div className="mt-4 space-y-2.5">
                <p className="px-1 text-[11px] font-medium text-[#A1A1AE]">
                  Available Endpoints
                </p>
                {visibleLocations.length > 0 ? (
                  visibleLocations.map((loc) => {
                    const isSelected = loc.id === selectedLocationId;
                    return (
                      <button
                        key={loc.id}
                        type="button"
                        onClick={() => onSelectLocation?.(loc.id)}
                        className={`flex w-full items-center justify-between rounded-2xl border px-3.5 py-3.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#917BFF] ${
                          isSelected
                            ? 'border-[#917BFF]/60 bg-[#917BFF]/12'
                            : 'border-white/[0.08] bg-[#191A22] hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {loc.id === 'usa' ? (
                            <UsaFlagIcon className="h-7 w-7" />
                          ) : (
                            <UkFlagIcon className="h-7 w-7" />
                          )}
                          <div>
                            <div className="text-xs font-semibold text-white">
                              {loc.country}
                            </div>
                            <div className="text-[11px] text-[#A1A1AE]">
                              {loc.subtitle}
                            </div>
                          </div>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                            isSelected ? 'border-[#B29AFF]' : 'border-[#696A78]'
                          }`}
                        >
                          {isSelected && (
                            <span className="h-2 w-2 rounded-full bg-[#B29AFF]" />
                          )}
                        </span>
                      </button>
                    );
                  })
                ) : (
                  <div className="rounded-2xl border border-white/[0.06] bg-[#14151C] px-4 py-6 text-center text-xs text-[#696A78]">
                    Only USA and UK locations are currently supported.
                  </div>
                )}
              </div>
            </div>

            {/* Transparent Notice */}
            <div className="rounded-xl border border-white/[0.06] bg-[#14151C] px-3 py-2.5 text-[11px] leading-relaxed text-[#A1A1AE]">
              Illustrative interface preview. Download the Android APK to connect to live endpoints.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
