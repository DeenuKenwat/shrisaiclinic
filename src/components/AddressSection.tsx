import React from 'react';
import { Clock, ExternalLink, Info, Instagram, MapPin, Phone } from 'lucide-react';
import { CLINIC_CONFIG, type LocalizedContent } from '../data/clinicContent';

interface AddressSectionProps {
  content: LocalizedContent;
}

export const AddressSection: React.FC<AddressSectionProps> = ({ content }) => {
  const { addressSection } = content;

  return (
    <section
      id="address"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="max-w-2xl space-y-2.5 mb-8">
        <span className="inline-flex items-center rounded-full bg-[#EFF5F0] px-3.5 py-1.5 text-xs font-semibold text-[#0D4A3E] border border-[#0D4A3E]/10">
          {addressSection.badge}
        </span>
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#141C1A]">
          {addressSection.headlineStart}{' '}
          <span className="text-[#196A57]">
            {addressSection.headlineHighlight}
          </span>
        </h2>
        <p className="text-sm sm:text-base text-[#4F5D58] leading-relaxed">
          {addressSection.subtext}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Clinic Details, Timings & Phone */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-[26px] border border-[#0D4A3E]/10 bg-[#FAFDFB] p-6 sm:p-7 shadow-2xs space-y-6">
          <div className="space-y-5">
            {/* Address */}
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0D4A3E] text-white">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#196A57]">
                  {addressSection.addressLabel}
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#141C1A]">
                  {content.fullAddress}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#4F5D58]">
                  {content.landmarkNote}
                </p>
              </div>
            </div>

            {/* Timings */}
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF5F0] text-[#0D4A3E] border border-[#0D4A3E]/10">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#196A57]">
                  {addressSection.timingsLabel}
                </p>
                <div className="mt-2 space-y-2 rounded-2xl bg-white p-3.5 border border-[#0D4A3E]/8 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[#141C1A]">
                      {addressSection.morningLabel}
                    </span>
                    <span className="font-medium text-[#0D4A3E] tabular-nums">
                      {addressSection.morningTime}
                    </span>
                  </div>
                  <div className="h-px bg-[#EFF5F0]" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[#141C1A]">
                      {addressSection.eveningLabel}
                    </span>
                    <span className="font-medium text-[#0D4A3E] tabular-nums">
                      {addressSection.eveningTime}
                    </span>
                  </div>
                  <div className="h-px bg-[#EFF5F0]" />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-semibold text-[#141C1A]">
                      {addressSection.sundayLabel}
                    </span>
                    <span className="text-xs text-[#4F5D58]">
                      {addressSection.sundayTime}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Phone & Instagram */}
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF5F0] text-[#0D4A3E] border border-[#0D4A3E]/10">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="space-y-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#196A57]">
                    {addressSection.phoneLabel}
                  </p>
                  <a
                    href={`tel:+${CLINIC_CONFIG.whatsappNumber}`}
                    className="mt-1 inline-block font-display text-lg font-bold text-[#141C1A] hover:text-[#0D4A3E] tabular-nums"
                  >
                    {CLINIC_CONFIG.displayPhone}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={CLINIC_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#FDF2F8] px-3 py-1 text-xs font-semibold text-[#9D174D] border border-[#FBCFE8] hover:bg-[#FCE7F3] transition-colors"
                  >
                    <Instagram className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {addressSection.instagramLabel}: {CLINIC_CONFIG.instagramHandle}
                    </span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                {CLINIC_CONFIG.isSampleTimings && (
                  <p className="flex items-center gap-1.5 text-xs text-[#75847E]">
                    <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{addressSection.sampleNotice}</span>
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-2">
            <a
              href={CLINIC_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0D4A3E] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#09372E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A3E]"
            >
              <span>{addressSection.directionsCta}</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={`tel:+${CLINIC_CONFIG.whatsappNumber}`}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0D4A3E] border border-[#0D4A3E]/20 hover:bg-[#EFF5F0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A3E]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{addressSection.callCta}</span>
            </a>
          </div>
        </div>

        {/* Right: Embedded Google Map */}
        <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[420px] overflow-hidden rounded-[26px] border border-[#0D4A3E]/12 bg-[#EFF5F0] shadow-xs">
          <iframe
            title={`Google Map location for ${content.clinicName}, ${content.fullAddress}`}
            src={CLINIC_CONFIG.googleMapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full min-h-[340px] sm:min-h-[420px] border-0"
          />
          <div className="pointer-events-none absolute bottom-4 left-4 right-4 sm:right-auto max-w-sm rounded-2xl bg-white/95 backdrop-blur-md px-4 py-3 shadow-lg border border-[#0D4A3E]/10">
            <p className="font-display text-sm font-bold text-[#141C1A]">
              {content.clinicName}
            </p>
            <p className="text-xs text-[#4F5D58] mt-0.5">
              {addressSection.mapCaption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
