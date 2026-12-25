import React from 'react';
import { ArrowRight, Clock, Instagram, MapPin, Phone } from 'lucide-react';
import { CLINIC_CONFIG, type LocalizedContent } from '../data/clinicContent';
import { ClinicLogo } from './ClinicLogo';

interface MissionFooterProps {
  content: LocalizedContent;
  onOpenBot: (preselectProblem?: string) => void;
}

export const MissionFooter: React.FC<MissionFooterProps> = ({
  content,
  onOpenBot,
}) => {
  const { missionBanner, footer, nav } = content;

  return (
    <footer className="mx-auto max-w-7xl px-4 pb-24 sm:pb-10 pt-4 sm:px-6 lg:px-8">
      {/* Dark Green Mission CTA Banner (matching bottom of Helix reference) */}
      <div className="relative overflow-hidden rounded-[28px] bg-[#0D4A3E] px-6 py-7 text-white shadow-xl shadow-[#0D4A3E]/15 sm:px-10 sm:py-8">
        {/* Decorative subtle arcs */}
        <div
          className="pointer-events-none absolute -bottom-16 right-16 h-48 w-48 rounded-full border border-white/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-4 h-64 w-64 rounded-full border border-white/10"
          aria-hidden="true"
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <ClinicLogo
            variant="light"
            title={missionBanner.titleLine1}
            subtitle={missionBanner.titleLine2}
          />

          <p className="max-w-md text-sm sm:text-base text-white/85 leading-relaxed">
            {missionBanner.description}
          </p>

          <button
            type="button"
            onClick={() => onOpenBot()}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm sm:text-base font-bold text-[#0D4A3E] shadow-sm transition-all hover:bg-[#EFF5F0] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D4A3E]"
          >
            <span>{missionBanner.cta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#0D4A3E]/10 pt-8 md:grid-cols-12">
        <div className="md:col-span-5 space-y-3">
          <ClinicLogo
            title={content.clinicName}
            subtitle={content.doctorName}
          />
          <p className="max-w-sm text-sm leading-relaxed text-[#4F5D58]">
            {footer.tagline}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <p className="inline-flex items-center rounded-full bg-[#EFF5F0] px-3 py-1 text-xs font-medium text-[#0D4A3E]">
              {footer.bilingualNote}
            </p>
            <a
              href={CLINIC_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F8] px-3 py-1 text-xs font-semibold text-[#9D174D] border border-[#FBCFE8] hover:bg-[#FCE7F3] transition-colors"
            >
              <Instagram className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{CLINIC_CONFIG.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#141C1A]">
            {footer.quickLinksTitle}
          </h3>
          <ul className="space-y-2 text-sm text-[#4F5D58]">
            <li>
              <a href="#home" className="hover:text-[#0D4A3E] transition-colors">
                {nav.home}
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-[#0D4A3E] transition-colors">
                {nav.about}
              </a>
            </li>
            <li>
              <a
                href="#services"
                className="hover:text-[#0D4A3E] transition-colors"
              >
                {nav.services}
              </a>
            </li>
            <li>
              <a
                href="#booking"
                className="hover:text-[#0D4A3E] transition-colors"
              >
                {nav.booking}
              </a>
            </li>
            <li>
              <a
                href="#address"
                className="hover:text-[#0D4A3E] transition-colors"
              >
                {nav.address}
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#141C1A]">
            {footer.contactTitle}
          </h3>
          <ul className="space-y-2.5 text-sm text-[#4F5D58]">
            <li className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#0D4A3E]"
                aria-hidden="true"
              />
              <span>{content.fullAddress}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-[#0D4A3E]"
                aria-hidden="true"
              />
              <span>{footer.timingsSummary}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone
                className="h-4 w-4 shrink-0 text-[#0D4A3E]"
                aria-hidden="true"
              />
              <a
                href={`tel:+${CLINIC_CONFIG.whatsappNumber}`}
                className="font-medium text-[#141C1A] hover:text-[#0D4A3E]"
              >
                {CLINIC_CONFIG.displayPhone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-8 border-t border-[#0D4A3E]/10 pt-5 text-center sm:text-left">
        <p className="text-xs text-[#75847E]">{footer.copyright}</p>
      </div>
    </footer>
  );
};
