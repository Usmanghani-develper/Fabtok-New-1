import React, { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { APK_DOWNLOAD_URL } from '../data/fabtokData';
import { FabTokLogo } from './FabTokLogo';

interface NavbarProps {
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'About', path: '/about' },
  { label: 'Features', path: '/#features' },
  { label: 'Locations', path: '/#locations' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
  { label: 'Install', path: '/install' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    closeMobile();
    if (path.startsWith('/#')) {
      e.preventDefault();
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
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-white/[0.08] bg-[#08090D]/90 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#917BFF] rounded-lg"
          aria-label="FabTok VPN home"
        >
          <FabTokLogo />
        </a>

        {/* Zone 2: Center navigation links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => handleLinkClick(e, item.path)}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#A1A1AE] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#917BFF] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={APK_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-gradient-to-r from-[#917BFF] to-[#B29AFF] px-5 py-2.5 text-sm font-semibold text-[#08090D] ring-1 ring-[#B29AFF]/40 transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B29AFF]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download APK</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.1] bg-[#191A22] text-white lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#917BFF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-white/[0.08] bg-[#08090D]/95 px-4 pb-6 pt-4 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className="flex h-11 items-center rounded-xl px-3 text-base font-medium text-[#A1A1AE] transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-white/[0.08]">
            <a
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobile}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#917BFF] to-[#B29AFF] px-6 text-sm font-semibold text-[#08090D]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download APK</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
