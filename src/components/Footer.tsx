import React from 'react';
import { Download } from 'lucide-react';
import { APK_DOWNLOAD_URL, type InfoModalType } from '../data/fabtokData';
import { FabTokLogo } from './FabTokLogo';

interface FooterProps {
  onOpenModal: (type: Exclude<InfoModalType, null>) => void;
  onNavigate: (path: string) => void;
}

export function Footer({ onOpenModal, onNavigate }: FooterProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    if (path.startsWith('/#')) {
      if (window.location.pathname !== '/') {
        onNavigate('/');
        setTimeout(() => {
          const el = document.querySelector(path.replace('/', ''));
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        const el = document.querySelector(path.replace('/', ''));
        el?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      onNavigate(path);
    }
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#08090D] pb-12 pt-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#917BFF] rounded-lg"
            >
              <FabTokLogo />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#A1A1AE]">
              Simple. Creator-focused. Connected.
            </p>
            <p className="mt-2 text-xs text-[#696A78]">
              Create. Test. Reach the Right Audience.
            </p>
          </div>

          {/* 4 Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {/* Column 1: Product */}
            <div>
              <h3 className="text-sm font-semibold text-white">Product</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AE]">
                <li>
                  <a href="/about" onClick={(e) => handleLinkClick(e, '/about')} className="transition-colors hover:text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="/#features" onClick={(e) => handleLinkClick(e, '/#features')} className="transition-colors hover:text-white">
                    Features
                  </a>
                </li>
                <li>
                  <a href="/blog" onClick={(e) => handleLinkClick(e, '/blog')} className="transition-colors hover:text-white">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="/#locations" onClick={(e) => handleLinkClick(e, '/#locations')} className="transition-colors hover:text-white">
                    Supported Locations
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Resources */}
            <div>
              <h3 className="text-sm font-semibold text-white">Resources</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AE]">
                <li>
                  <a href="/faq" onClick={(e) => handleLinkClick(e, '/faq')} className="transition-colors hover:text-white">
                    FAQs
                  </a>
                </li>
                <li>
                  <a href="/install" onClick={(e) => handleLinkClick(e, '/install')} className="transition-colors hover:text-white">
                    Installation Guide
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => handleLinkClick(e, '/contact')} className="transition-colors hover:text-white">
                    Contact Support
                  </a>
                </li>
                <li>
                  <a href="/sitemap" onClick={(e) => handleLinkClick(e, '/sitemap')} className="transition-colors hover:text-white">
                    Sitemap
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Legal */}
            <div>
              <h3 className="text-sm font-semibold text-white">Legal</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AE]">
                <li>
                  <a href="/privacy" onClick={(e) => handleLinkClick(e, '/privacy')} className="transition-colors hover:text-white">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms" onClick={(e) => handleLinkClick(e, '/terms')} className="transition-colors hover:text-white">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="/refund" onClick={(e) => handleLinkClick(e, '/refund')} className="transition-colors hover:text-white">
                    Refund Policy
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Download */}
            <div>
              <h3 className="text-sm font-semibold text-white">Download</h3>
              <ul className="mt-4 space-y-3 text-sm text-[#A1A1AE]">
                <li>
                  <a
                    href={APK_DOWNLOAD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#191A22] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#917BFF]/60 hover:text-[#B29AFF]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#B29AFF]" aria-hidden="true" />
                    <span>Android APK</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 border-t border-white/[0.08] pt-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <p className="text-xs text-[#696A78]">
              Copyright &copy; 2026 FabTok VPN. All rights reserved.
            </p>
            <p className="max-w-2xl text-xs leading-relaxed text-[#696A78] md:text-right">
              FabTok VPN does not guarantee changes to how TikTok or other platforms determine audience location, reach, recommendations, or account distribution.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
