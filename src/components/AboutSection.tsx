import React from 'react';
import { ArrowRight, Building2, Check, Instagram, ListChecks } from 'lucide-react';
import { CLINIC_CONFIG, type LocalizedContent } from '../data/clinicContent';

interface AboutSectionProps {
  content: LocalizedContent;
  onOpenBot: (preselectProblem?: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  content,
  onOpenBot,
}) => {
  const { aboutSection } = content;

  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Clinic Storefront Photo with Floating Overlay Badge */}
        <div className="lg:col-span-6 relative">
          <div className="relative overflow-hidden rounded-[28px] border border-[#0D4A3E]/12 bg-[#EFF5F0] shadow-lg shadow-[#0D4A3E]/8">
            <img
              src="/images/clinic-exterior.jpg"
              alt={`${content.clinicName} — ${content.fullAddress}`}
              loading="lazy"
              width={720}
              height={450}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          {/* Floating Left Glass Card (echoing Helix reference) */}
          <div className="mt-4 sm:mt-0 sm:absolute sm:-left-4 sm:bottom-8 flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur-md px-4 py-3.5 shadow-xl shadow-[#0D4A3E]/12 border border-[#0D4A3E]/10 max-w-xs">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0D4A3E] text-white">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-[#141C1A] leading-tight">
                {aboutSection.imageBadgeTitle}
              </p>
              <p className="text-xs text-[#4F5D58] mt-0.5">
                {aboutSection.imageBadgeSub}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Doctor & Clinic Overview */}
        <div className="lg:col-span-6 space-y-5">
          <span className="inline-flex items-center rounded-full bg-[#EFF5F0] px-3.5 py-1.5 text-xs font-semibold text-[#0D4A3E] border border-[#0D4A3E]/10">
            {aboutSection.badge}
          </span>

          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#141C1A] leading-[1.18] text-balance">
            {aboutSection.headlineStart}{' '}
            <span className="text-[#196A57]">
              {aboutSection.headlineHighlight}
            </span>{' '}
            {aboutSection.headlineEnd}
          </h2>

          {/* Doctor identity strip + Instagram link */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-3 rounded-2xl bg-[#F4F8F5] px-4 py-2.5 border border-[#0D4A3E]/10">
              <img
                src="/images/doctor-jitendra.jpg"
                alt={content.doctorName}
                loading="lazy"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover object-top border-2 border-white shadow-xs"
              />
              <div>
                <p className="font-display text-sm font-bold text-[#141C1A]">
                  {content.doctorName}
                </p>
                <p className="text-xs text-[#4F5D58]">{content.doctorRole}</p>
              </div>
            </div>

            <a
              href={CLINIC_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FDF2F8] to-[#FFF7ED] px-4 py-2 text-xs sm:text-sm font-semibold text-[#9D174D] border border-[#FBCFE8] hover:shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A3E]"
            >
              <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{aboutSection.instagramCta}</span>
            </a>
          </div>

          <p className="text-base leading-relaxed text-[#4F5D58]">
            {aboutSection.bioParagraph1}
          </p>

          <p className="text-base leading-relaxed text-[#4F5D58]">
            {aboutSection.bioParagraph2}
          </p>

          <ul className="space-y-2.5 pt-1">
            {aboutSection.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm sm:text-base font-medium text-[#141C1A]"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DCEADD] text-[#0D4A3E]">
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onOpenBot()}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#0D4A3E] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-md shadow-[#0D4A3E]/20 transition-all hover:bg-[#09372E] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A3E] focus-visible:ring-offset-2"
            >
              <span>{aboutSection.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#booking"
              className="group inline-flex min-h-[48px] items-center gap-3 rounded-full pr-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A3E]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EFF5F0] text-[#0D4A3E] border border-[#0D4A3E]/12 transition-transform group-hover:scale-105">
                <ListChecks className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-left">
                <span className="block text-sm font-semibold text-[#141C1A] group-hover:text-[#0D4A3E]">
                  {aboutSection.secondaryCta}
                </span>
                <span className="block text-xs text-[#4F5D58]">
                  {aboutSection.secondarySub}
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
