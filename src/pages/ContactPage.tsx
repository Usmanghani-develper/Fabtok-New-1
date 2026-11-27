import React, { useEffect } from 'react';
import { Mail, ShieldCheck, Sparkles, Send } from 'lucide-react';
import { SUPPORT_EMAIL } from '../data/fabtokData';
import { applyPageSeo } from '../utils/seoMeta';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  useEffect(() => {
    applyPageSeo({
      title: 'Contact FabTok VPN | Support & Inquiries',
      description:
        'Contact the FabTok VPN support team for help with Android APK installation, USA and UK locations, or subscription inquiries.',
      path: '/contact',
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
          <span className="text-[#917BFF]" aria-current="page">Contact</span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#917BFF]/30 bg-[#917BFF]/10 px-3.5 py-1.5 text-xs font-semibold text-[#B29AFF]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Get in Touch
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            We are Here to Help
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#A1A1AE]">
            Have questions about FabTok VPN installation, subscription details, or technical operation? Reach out to our support team directly.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.08] bg-[#191A22] p-6 sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#917BFF]/15 text-[#917BFF]" aria-hidden="true">
              <Mail className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-white">Direct Support Email</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AE]">
              For all customer inquiries, technical troubleshooting, and subscription support:
            </p>
            <div className="mt-6">
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="inline-flex items-center gap-2 text-base font-semibold text-[#B29AFF] hover:underline"
              >
                {SUPPORT_EMAIL}
                <Send className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#191A22] p-6 sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#917BFF]/15 text-[#917BFF]" aria-hidden="true">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-white">Official Release Channel</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AE]">
              Always download the official FabTok VPN Android APK from our verified GitHub repository release link to ensure app authenticity.
            </p>
            <div className="mt-6">
              <a
                href="/install"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/install');
                }}
                className="text-sm font-semibold text-[#B29AFF] hover:underline"
              >
                View Installation Guide &rarr;
              </a>
            </div>
          </div>
        </div>

        {/* FAQ Prompt */}
        <div className="mt-12 rounded-2xl border border-white/[0.08] bg-[#191A22] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white">Looking for Quick Answers?</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#A1A1AE]">
            Check out our Frequently Asked Questions page for instant details regarding USA and UK locations, Android compatibility, and installation steps.
          </p>
          <div className="mt-6">
            <a
              href="/faq"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/faq');
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#917BFF] px-5 py-3 text-sm font-bold text-white transition-all hover:bg-[#8165ff]"
            >
              Browse FAQ Page
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
