import React from 'react';
import { TRUST_METRICS } from '../data/fabtokData';

export function TrustStrip() {
  return (
    <section
      aria-label="Workflow focus"
      className="border-y border-white/[0.06] bg-[#101116]/75 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-[#A1A1AE]">
          Built for creators and international research workflows
        </p>

        <div className="mt-7 grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {TRUST_METRICS.map((item) => (
            <div
              key={item.value}
              className="flex flex-col items-center justify-center px-6 py-4 text-center sm:py-2"
            >
              <div className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs font-medium text-[#696A78] sm:text-sm">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
