import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Stethoscope, Pill } from 'lucide-react';
import type { LocalizedContent } from '../data/clinicContent';

interface ServicesSectionProps {
  content: LocalizedContent;
  onOpenBot: (preselectProblem?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  content,
  onOpenBot,
}) => {
  const { servicesSection } = content;
  const [activeTab, setActiveTab] = useState<'clinic' | 'store'>('clinic');

  const items =
    activeTab === 'clinic'
      ? servicesSection.clinicDetails
      : servicesSection.storeDetails;

  return (
    <section
      id="services"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
    >
      {/* 4 Signature Pastel Service Cards (matching reference layout) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
        {servicesSection.cards.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => onOpenBot(card.preselectProblem)}
            className={`group relative flex flex-col justify-between overflow-hidden rounded-[24px] ${card.bgClass} p-5 text-left border border-[#0D4A3E]/8 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0D4A3E]/8 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A3E]`}
          >
            {/* Top-right circular arrow badge */}
            <span
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0D4A3E] shadow-xs transition-colors group-hover:bg-[#0D4A3E] group-hover:text-white"
              aria-hidden="true"
            >
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>

            {/* 3D Icon Visual Area */}
            <div className="mb-3 flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl">
              <img
                src={card.image}
                alt={card.title}
                loading="lazy"
                width={260}
                height={200}
                className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#141C1A] group-hover:text-[#0D4A3E] transition-colors">
                {card.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4F5D58]">
                {card.subtitle}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Interactive Clinic Treatments & Medical Store Breakdown */}
      <div className="mt-8 rounded-[26px] border border-[#0D4A3E]/10 bg-[#FAFDFB] p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#196A57]">
              {servicesSection.tapToBookHint}
            </p>
            <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#141C1A]">
              {servicesSection.tabsLabel}
            </h3>
          </div>

          <div
            role="tablist"
            aria-label={servicesSection.tabsLabel}
            className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-[#EFF5F0] p-1.5 border border-[#0D4A3E]/10"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'clinic'}
              onClick={() => setActiveTab('clinic')}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'clinic'
                  ? 'bg-[#0D4A3E] text-white shadow-xs'
                  : 'text-[#4F5D58] hover:text-[#0D4A3E]'
              }`}
            >
              <Stethoscope className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{servicesSection.clinicTabLabel}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'store'}
              onClick={() => setActiveTab('store')}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'store'
                  ? 'bg-[#0D4A3E] text-white shadow-xs'
                  : 'text-[#4F5D58] hover:text-[#0D4A3E]'
              }`}
            >
              <Pill className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{servicesSection.storeTabLabel}</span>
            </button>
          </div>
        </div>

        <div
          role="tabpanel"
          className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => onOpenBot(item.title)}
              className="flex items-start gap-3 rounded-2xl bg-white p-4 text-left border border-[#0D4A3E]/8 shadow-2xs transition-all hover:border-[#0D4A3E]/30 hover:shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A3E]"
            >
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#196A57]"
                aria-hidden="true"
              />
              <div>
                <h4 className="font-display text-sm sm:text-base font-bold text-[#141C1A]">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#4F5D58]">
                  {item.detail}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
