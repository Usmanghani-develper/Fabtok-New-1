import React, { useEffect } from 'react';
import { Download, Mail, X } from 'lucide-react';
import {
  APK_DOWNLOAD_URL,
  INFO_MODALS,
  SUPPORT_EMAIL,
  type InfoModalType,
} from '../data/fabtokData';

interface InfoModalProps {
  modalType: InfoModalType;
  onClose: () => void;
}

export function InfoModal({ modalType, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!modalType) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalType, onClose]);

  if (!modalType) return null;

  const content = INFO_MODALS[modalType];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="info-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#101116] p-6 text-white shadow-[0_30px_90px_rgba(0,0,0,0.85)] sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <h2 id="info-modal-title" className="text-xl font-bold tracking-tight text-white">
              {content.title}
            </h2>
            <p className="mt-1 text-xs text-[#A1A1AE]">{content.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-[#191A22] text-[#A1A1AE] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#917BFF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {content.sections.map((section) => (
            <div key={section.heading} className="space-y-1.5">
              <h3 className="text-sm font-semibold text-[#B29AFF]">{section.heading}</h3>
              <p className="text-sm leading-relaxed text-[#A1A1AE]">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
          {modalType === 'support' ? (
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-[#917BFF] to-[#B29AFF] px-5 text-xs font-semibold text-[#08090D] transition-all hover:brightness-110"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email {SUPPORT_EMAIL}</span>
            </a>
          ) : (
            <a
              href={APK_DOWNLOAD_URL}
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-[#917BFF] to-[#B29AFF] px-5 text-xs font-semibold text-[#08090D] transition-all hover:brightness-110"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download APK</span>
            </a>
          )}

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center rounded-full border border-white/[0.12] bg-[#191A22] px-5 text-xs font-semibold text-white transition-colors hover:border-white/25"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
