import React, { useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { INFO_MODALS, SUPPORT_EMAIL } from '../data/fabtokData';
import { applyPageSeo } from '../utils/seoMeta';

interface PrivacyPageRouteProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPageRoute({ onNavigate }: PrivacyPageRouteProps) {
  const content = INFO_MODALS.privacy;

  useEffect(() => {
    applyPageSeo({
      title: 'Privacy Policy | FabTok VPN Android App',
      description:
        'Read the FabTok VPN Privacy Policy covering Android VPN connection routing, website interactions, and support email communications.',
      path: '/privacy',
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
          <span className="text-[#917BFF]" aria-current="page">Privacy Policy</span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#917BFF]/30 bg-[#917BFF]/10 px-3.5 py-1.5 text-xs font-semibold text-[#B29AFF]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Legal Document
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {content.title}
          </h1>
          <p className="mt-4 text-lg text-[#A1A1AE]">{content.subtitle}</p>
        </div>

        {/* Sections */}
        <div className="mt-10 space-y-8">
          {content.sections.map((sec) => (
            <section key={sec.heading} className="rounded-2xl border border-white/[0.08] bg-[#191A22] p-6 sm:p-8">
              <h2 className="text-xl font-bold text-white">{sec.heading}</h2>
              <p className="mt-3 leading-relaxed text-[#A1A1AE]">{sec.body}</p>
            </section>
          ))}

          <section className="rounded-2xl border border-white/[0.08] bg-[#191A22] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-white">Contact Regarding Privacy</h2>
            <p className="mt-3 leading-relaxed text-[#A1A1AE]">
              If you have any questions or concerns regarding our privacy practices, please contact us at{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[#B29AFF] underline">
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
