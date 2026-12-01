import React, { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { APK_DOWNLOAD_URL } from '../data/fabtokData';
import { FabTokLogo } from './FabTokLogo';

interface NavbarProps {
  currentPath: string;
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

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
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

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  const isLinkActive = (path: string) => {
    if (path.startsWith('/#')) return false;
    if (path === '/blog') {
      return currentPath === '/blog' || currentPath.startsWith('/blog/');
    }
    return currentPath === path;
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    closeMobile();
    if (path.startsWith('/#')) {
      e.preventDefault();
      if (window.location.pathname !== '/') {
        onNavigate('/');
        setTimeout(() => {
          const el = document.querySelector(path.replace('/', ''));
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-[1140px]">
        {/* Floating Glass Navigation Bar */}
        <div
          className={`pointer-events-auto flex h-14 sm:h-[60px] items-center justify-between gap-6 rounded-full border px-4 sm:px-5 transition-all duration-200 ${
            scrolled || mobileOpen
              ? 'border-[#917BFF]/25 bg-[#0D0E14]/90 shadow-xl shadow-black/50 backdrop-blur-2xl ring-1 ring-white/[0.04]'
              : 'border-white/[0.1] bg-[#101116]/75 shadow-lg shadow-black/30 backdrop-blur-xl'
          }`}
        >
          {/* Zone 1: Brand wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              closeMobile();
              onNavigate('/');
            }}
            className="whitespace-nowrap shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#917BFF]"
            aria-label="FabTok VPN home"
          >
            <FabTokLogo size="sm" />
          </a>

          {/* Zone 2: Center navigation links */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((item) => {
              const active = isLinkActive(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#917BFF] rounded-sm ${
                    active
                      ? 'text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-[#917BFF]'
                      : 'text-[#A1A1AE] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-gradient-to-r from-[#917BFF] to-[#B29AFF] px-4 py-2 text-sm font-semibold text-[#08090D] ring-1 ring-[#B29AFF]/40 transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B29AFF]"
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-[#191A22]/90 text-white transition-colors hover:border-[#917BFF]/45 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#917BFF]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Floating Mobile Navigation Drawer */}
        {mobileOpen && (
          <div
            id="mobile-navigation-drawer"
            className="pointer-events-auto mt-2.5 rounded-2xl border border-white/[0.1] bg-[#0D0E14]/95 p-4 shadow-2xl shadow-black/60 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => {
                const active = isLinkActive(item.path);
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    aria-current={active ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    className={`flex h-11 items-center rounded-xl px-3.5 text-base font-medium transition-colors ${
                      active
                        ? 'bg-[#917BFF]/15 text-white'
                        : 'text-[#A1A1AE] hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
            <div className="mt-4 border-t border-white/[0.08] pt-4">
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
      </div>
    </header>
  );
}
