import React from 'react';
import {
  Activity,
  ArrowRight,
  Clock,
  ShieldCheck,
  Users,
  Stethoscope,
  Pill,
} from 'lucide-react';
import type { LocalizedContent } from '../data/clinicContent';

interface HeroProps {
  content: LocalizedContent;
  onOpenBot: (preselectProblem?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ content, onOpenBot }) => {
  const { hero } = content;

  return (
    <section id="home" className="mx-auto max-w-7xl px-3 pt-2 sm:px-6 sm:pt-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[24px] sm:rounded-[36px] bg-gradient-to-br from-[#F7FAF7] via-[#EFF5F0] to-[#E6F0EA] border border-[#0D4A3E]/10 px-4 py-6 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        {/* Soft background decorative aura */}
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#196A57]/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-[#D8EAE0]/50 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Headline & CTA */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-[#0D4A3E] shadow-xs border border-[#0D4A3E]/10">
              <Activity className="h-4 w-4 text-[#196A57] shrink-0" aria-hidden="true" />
              <span>{hero.badge}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#141C1A] leading-[1.13] text-balance">
              {hero.headlineStart}{' '}
              <span className="text-[#196A57]">{hero.headlineHighlight}</span>{' '}
              {hero.headlineEnd}
            </h1>

            <p className="max-w-xl text-sm sm:text-[17px] leading-relaxed text-[#4F5D58]">
              {hero.description}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-1">
              <button
                type="button"
                onClick={() => onOpenBot()}
                className="inline-flex min-h-[48px] sm:min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#0D4A3E] px-6 sm:px-7 py-3 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#0D4A3E]/20 transition-all hover:bg-[#09372E] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A3E] focus-visible:ring-offset-2"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#address"
                className="group inline-flex min-h-[48px] items-center gap-3 rounded-full pr-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A3E]"
              >
                <span className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#0D4A3E] shadow-sm border border-[#0D4A3E]/12 transition-transform group-hover:scale-105">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-left">
                  <span className="block text-sm font-semibold text-[#141C1A] group-hover:text-[#0D4A3E]">
                    {hero.secondaryCta}
                  </span>
                  <span className="block text-xs text-[#4F5D58]">
                    {hero.secondarySub}
                  </span>
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Doctor Photo & Organic Floating Cards */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[490px]">
              {/* Organic backdrop rounded blob */}
              <div
                className="absolute inset-x-4 top-5 bottom-2 rounded-[36px] bg-gradient-to-b from-[#DCEAE1] to-[#CBE0D3] opacity-70"
                aria-hidden="true"
              />

              {/* Main Doctor Portrait (positioned left/center on sm+ so right side card sits cleanly beside it) */}
              <div className="relative z-10 mx-auto w-[86%] sm:mx-0 sm:ml-6 sm:w-[64%] overflow-hidden rounded-[28px] border-4 border-white bg-[#E8F1EB] shadow-xl shadow-[#0D4A3E]/12">
                <img
                  src="/images/doctor-jitendra.jpg"
                  alt={`${content.doctorName} — ${content.clinicName}`}
                  width={540}
                  height={675}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                {/* Subtle bottom gradient for Doctor Name caption */}
                <div className="bg-gradient-to-t from-[#0D4A3E]/95 via-[#0D4A3E]/55 to-transparent px-4 pb-3.5 pt-10 text-white absolute inset-x-0 bottom-0">
                  <p className="font-display text-sm sm:text-base font-bold leading-tight">
                    {content.doctorName}
                  </p>
                  <p className="text-[11px] sm:text-xs text-white/90 mt-0.5 leading-snug">
                    {content.doctorRole}
                  </p>
                </div>
              </div>

              {/* Right-side Clinic+Pharmacy card (non-overlapping beside portrait on sm+) */}
              <div className="hidden sm:flex flex-col justify-between absolute right-0 top-24 z-20 w-[166px] rounded-3xl bg-white/92 backdrop-blur-md p-4 shadow-lg shadow-[#0D4A3E]/8 border border-[#0D4A3E]/10">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0D4A3E] text-white">
                    <Stethoscope className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E8F2EC] text-[#0D4A3E]">
                    <Pill className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-3">
                  <p className="text-xs font-bold text-[#141C1A]">
                    {hero.sideCardTitle}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[#4F5D58]">
                    {hero.sideCardSub}
                  </p>
                </div>
              </div>

              {/* Top-Right Floating Trust Card */}
              <div className="animate-float-slow absolute right-1 top-2 sm:right-2 sm:top-2 z-20 flex items-center gap-2.5 rounded-2xl bg-white px-3 py-2 sm:px-3.5 sm:py-2.5 shadow-lg shadow-[#0D4A3E]/10 border border-[#0D4A3E]/10">
                <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF5F0] text-[#0D4A3E]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs sm:text-base font-extrabold text-[#141C1A] leading-none">
                    {hero.topFloatingStat}
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-[#4F5D58] mt-1">
                    {hero.topFloatingLabel}
                  </p>
                </div>
              </div>

              {/* Bottom-Left Floating Experience Card */}
              <div className="absolute left-1 bottom-20 sm:left-0 sm:bottom-20 z-20 flex items-center gap-2.5 rounded-2xl bg-white px-3 py-2 sm:px-3.5 sm:py-2.5 shadow-lg shadow-[#0D4A3E]/10 border border-[#0D4A3E]/10">
                <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-[#0D4A3E] text-white">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs sm:text-base font-extrabold text-[#141C1A] leading-none">
                    {hero.bottomFloatingTitle}
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-[#4F5D58] mt-1">
                    {hero.bottomFloatingSub}
                  </p>
                </div>
              </div>

              {/* Handwritten Script Accent Note positioned safely under the right card */}
              <div
                className="hidden sm:block absolute bottom-3 right-2 z-20 -rotate-6 text-right select-none"
                aria-hidden="true"
              >
                <p className="font-script text-2xl font-bold text-[#196A57] leading-none">
                  {hero.scriptNoteLine1}
                </p>
                <p className="font-script text-2xl font-bold text-[#0D4A3E] leading-none">
                  {hero.scriptNoteLine2}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
