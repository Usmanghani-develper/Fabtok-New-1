import React, { useState, useEffect } from 'react';
import { Sparkles, Minus, Plus, Search } from 'lucide-react';
import { FAQ_ITEMS } from '../data/fabtokData';
import { toggleFaqIndex } from '../utils/vpnPreview';
import { applyPageSeo } from '../utils/seoMeta';

interface FaqPageRouteProps {
  onNavigate: (path: string) => void;
}

export function FaqPageRoute({ onNavigate }: FaqPageRouteProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    applyPageSeo({
      title: 'Frequently Asked Questions | FabTok VPN',
      description:
        'Find clear answers to common questions about FabTok VPN, supported USA and UK locations, Android APK installation, and creator workflows.',
      path: '/faq',
    });
    window.scrollTo(0, 0);
  }, []);

  const filteredFaqs = FAQ_ITEMS.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          <span className="text-[#917BFF]" aria-current="page">FAQ</span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#917BFF]/30 bg-[#917BFF]/10 px-3.5 py-1.5 text-xs font-semibold text-[#B29AFF]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Help Center
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#A1A1AE]">
            Everything you need to know about FabTok VPN, USA and UK locations, and Android installation.
          </p>
        </div>

        {/* Search bar */}
        <div className="mt-8 max-w-md relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AE]" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search frequently asked questions"
            placeholder="Search questions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-white/[0.08] bg-[#191A22] py-3.5 pl-11 pr-4 text-sm text-white placeholder-[#A1A1AE] focus:border-[#917BFF] focus:outline-none"
          />
        </div>

        {/* Accordion list */}
        <div className="mt-10 space-y-3.5">
          {filteredFaqs.length === 0 ? (
            <p className="text-sm text-[#A1A1AE]">No matching questions found.</p>
          ) : (
            filteredFaqs.map((item) => {
              const isOpen = openId === item.id;
              const triggerId = `faq-page-trigger-${item.id}`;
              const panelId = `faq-page-panel-${item.id}`;
              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#917BFF]/45 bg-[#191A22]'
                      : 'border-white/[0.08] bg-[#191A22]/85 hover:border-white/[0.16]'
                  }`}
                >
                  <h2>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId((prev) => toggleFaqIndex(prev, item.id))}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#917BFF]"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#917BFF]/15 text-[#B29AFF]"
                      >
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                  </h2>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="border-t border-white/[0.06] px-6 pb-5 pt-3.5 text-sm leading-relaxed text-[#A1A1AE]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Support prompt */}
        <div className="mt-12 rounded-2xl border border-white/[0.08] bg-[#191A22] p-6 text-center sm:p-8">
          <h2 className="text-xl font-bold text-white">Still have questions?</h2>
          <p className="mt-2 text-sm text-[#A1A1AE]">
            Our support team is ready to help you with any installation or account inquiries.
          </p>
          <div className="mt-6">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#917BFF] px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#8165ff]"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
