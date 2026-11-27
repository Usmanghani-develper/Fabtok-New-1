import React from 'react';
import { Download, Globe, Shield } from 'lucide-react';
import { FEATURES_LIST, type FeatureItem } from '../data/fabtokData';

function FeatureIllustration({ id }: { id: FeatureItem['id'] }) {
  if (id === 'privacy') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden">
        {/* Vertical geometric pill arches matching reference */}
        <svg
          width="260"
          height="140"
          viewBox="0 0 260 140"
          fill="none"
          className="h-36 w-full max-w-[260px]"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="privArchGrad" x1="0" y1="0" x2="0" y2="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#917BFF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#917BFF" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          {[32, 62, 92, 148, 178, 208].map((x) => (
            <rect
              key={x}
              x={x}
              y="22"
              width="20"
              height="104"
              rx="10"
              stroke="url(#privArchGrad)"
              strokeWidth="1.25"
            />
          ))}
        </svg>

        <div className="absolute flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#B29AFF] to-[#917BFF] text-[#08090D] ring-4 ring-[#917BFF]/20">
          <Shield className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
        </div>
      </div>
    );
  }

  if (id === 'easy') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden">
        {/* Layered downward geometric chevrons matching reference */}
        <svg
          width="260"
          height="140"
          viewBox="0 0 260 140"
          fill="none"
          className="h-36 w-full max-w-[260px]"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="easyChevGrad" x1="130" y1="10" x2="130" y2="130" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B29AFF" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#917BFF" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <path d="M58 26L130 92L202 26" stroke="url(#easyChevGrad)" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M76 16L130 66L184 16" stroke="url(#easyChevGrad)" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M40 38L130 120L220 38" stroke="url(#easyChevGrad)" strokeWidth="1.25" strokeLinecap="round" strokeOpacity="0.55" />
        </svg>

        <div className="absolute flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#B29AFF] to-[#917BFF] text-[#08090D] ring-4 ring-[#917BFF]/20">
          <Download className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden">
      {/* Electric-blue concentric signal arcs matching reference */}
      <svg
        width="260"
        height="140"
        viewBox="0 0 260 140"
        fill="none"
        className="h-36 w-full max-w-[260px]"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="locArcGrad" x1="130" y1="20" x2="130" y2="135" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#55C8FF" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#55C8FF" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <path d="M24 128C48 76 86 52 130 52C174 52 212 76 236 128" stroke="url(#locArcGrad)" strokeWidth="1.35" />
        <path d="M48 128C68 88 96 70 130 70C164 70 192 88 212 128" stroke="url(#locArcGrad)" strokeWidth="1.35" />
        <path d="M72 128C88 100 107 88 130 88C153 88 172 100 188 128" stroke="url(#locArcGrad)" strokeWidth="1.35" />
      </svg>

      <div className="absolute flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#7CD8FF] to-[#55C8FF] text-[#08090D] ring-4 ring-[#55C8FF]/20">
        <Globe className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
      </div>
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#917BFF]">
            Features
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.65rem]">
            Why Use FabTok VPN
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AE]">
            Simple connectivity and practical tools designed around your international content workflow.
          </p>
        </div>

        {/* Three Feature Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURES_LIST.map((feature) => (
            <article
              key={feature.id}
              className={`group relative flex flex-col rounded-2xl border border-white/[0.08] bg-[#191A22] p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 ${
                feature.accent === 'blue'
                  ? 'hover:border-[#55C8FF]/50'
                  : 'hover:border-[#917BFF]/50'
              }`}
            >
              <div className="rounded-xl bg-[#101116]/75 px-3 py-2 border border-white/[0.04]">
                <FeatureIllustration id={feature.id} />
              </div>

              <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                {feature.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AE]">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
