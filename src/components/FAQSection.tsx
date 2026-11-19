import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/fabtokData';
import { toggleFaqIndex } from '../utils/vpnPreview';

interface FAQSectionProps {
  onOpenSupport: () => void;
}

export function FAQSection({ onOpenSupport }: FAQSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#917BFF]">
            FAQ
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.65rem]">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Centered Single-Open Accordion */}
        <div className="mx-auto mt-12 max-w-3xl space-y-3.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const triggerId = `faq-trigger-${item.id}`;

            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border transition-colors duration-150 ${
                  isOpen
                    ? 'border-[#917BFF]/45 bg-[#191A22]'
                    : 'border-white/[0.08] bg-[#191A22]/85 hover:border-white/[0.16]'
                }`}
              >
                <h3>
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
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="border-t border-white/[0.06] px-6 pb-5 pt-3.5 text-sm leading-relaxed text-[#A1A1AE]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-[#A1A1AE]">
          Need more help?{' '}
          <button
            type="button"
            onClick={onOpenSupport}
            className="font-semibold text-[#B29AFF] underline decoration-[#B29AFF]/30 underline-offset-4 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#917BFF] rounded-sm"
          >
            Contact Support
          </button>
        </p>
      </div>
    </section>
  );
}
