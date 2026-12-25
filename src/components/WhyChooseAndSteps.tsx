import React from 'react';
import {
  ArrowRight,
  CalendarCheck2,
  HeartHandshake,
  MessageCircle,
  Pill,
  Stethoscope,
} from 'lucide-react';
import type {
  Language,
  LocalizedContent,
  WhyChooseItem,
} from '../data/clinicContent';
import type { BookedSlotsMap } from '../utils/appointmentSlots';
import { AppointmentSlotPicker } from './AppointmentSlotPicker';

interface WhyChooseAndStepsProps {
  lang: Language;
  content: LocalizedContent;
  selectedDate: string;
  selectedSlotId: string;
  bookedSlots: BookedSlotsMap;
  onSelectDate: (dateIso: string) => void;
  onPickSlotAndBook: (slotId: string) => void;
  onOpenBot: (preselectProblem?: string) => void;
}

const whyIconMap: Record<WhyChooseItem['iconKey'], React.ReactNode> = {
  doctor: <Stethoscope className="h-5 w-5" aria-hidden="true" />,
  pharmacy: <Pill className="h-5 w-5" aria-hidden="true" />,
  care: <HeartHandshake className="h-5 w-5" aria-hidden="true" />,
  whatsapp: <MessageCircle className="h-5 w-5" aria-hidden="true" />,
};

export const WhyChooseAndSteps: React.FC<WhyChooseAndStepsProps> = ({
  lang,
  content,
  selectedDate,
  selectedSlotId,
  bookedSlots,
  onSelectDate,
  onPickSlotAndBook,
  onOpenBot,
}) => {
  const { whyChoose, bookingGuide } = content;
  const totalBookedForSelectedDate = Object.keys(bookedSlots).filter((k) =>
    k.startsWith(`${selectedDate}__`)
  ).length;

  return (
    <>
      {/* Why Choose Shri Sai Clinic & Medical */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 space-y-3">
            <span className="inline-flex items-center rounded-full bg-[#EFF5F0] px-3.5 py-1.5 text-xs font-semibold text-[#0D4A3E] border border-[#0D4A3E]/10">
              {whyChoose.badge}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141C1A] leading-tight">
              {whyChoose.headline}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#4F5D58]">
              {whyChoose.subtext}
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-4 sm:p-5 border border-[#0D4A3E]/8 shadow-2xs transition-all hover:shadow-md hover:border-[#0D4A3E]/20"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF5F0] text-[#0D4A3E]">
                  {whyIconMap[item.iconKey]}
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-[#141C1A]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#4F5D58]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Book + Live Date & 5-Minute Slot Selector */}
      <section
        id="booking"
        className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8"
      >
        <div className="rounded-[28px] sm:rounded-[34px] bg-gradient-to-br from-[#F4F8F5] via-[#EFF5F0] to-[#E9F2EC] border border-[#0D4A3E]/10 px-5 py-9 sm:px-10 sm:py-12 space-y-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0D4A3E] border border-[#0D4A3E]/10">
                <MessageCircle
                  className="h-3.5 w-3.5 text-[#196A57]"
                  aria-hidden="true"
                />
                <span>{bookingGuide.badge}</span>
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#141C1A] text-balance">
                {bookingGuide.headlineStart}{' '}
                <span className="text-[#196A57]">
                  {bookingGuide.headlineHighlight}
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#4F5D58] leading-relaxed">
                {bookingGuide.subtext}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenBot()}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#0D4A3E] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-md shadow-[#0D4A3E]/20 transition-all hover:bg-[#09372E] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A3E]"
            >
              <span>{bookingGuide.ctaButton}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* 3 Easy Steps */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {bookingGuide.steps.map((step) => (
              <div
                key={step.stepNumber}
                className="relative flex flex-col justify-between rounded-[24px] bg-white p-6 border border-[#0D4A3E]/10 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0D4A3E] font-display text-sm font-bold text-white tabular-nums">
                      {step.stepNumber}
                    </span>
                    <span
                      className="h-px flex-1 mx-3 bg-[#DCE8E0]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#141C1A]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4F5D58]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Live Date & 5-Minute Time Slot Booking Card */}
          <div className="rounded-[24px] bg-white p-5 sm:p-7 border border-[#0D4A3E]/12 shadow-sm space-y-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#0D4A3E]/10 pb-4">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#141C1A] flex items-center gap-2">
                  <CalendarCheck2
                    className="h-5 w-5 text-[#196A57] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{bookingGuide.liveSlotsTitle}</span>
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#4F5D58]">
                  {bookingGuide.liveSlotsSubtitle}
                </p>
              </div>

              {totalBookedForSelectedDate > 0 && (
                <span className="inline-flex items-center self-start sm:self-auto rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 border border-red-200 tabular-nums">
                  {totalBookedForSelectedDate}{' '}
                  {lang === 'en' && totalBookedForSelectedDate === 1
                    ? 'slot booked so far'
                    : bookingGuide.bookedCountLabel}
                </span>
              )}
            </div>

            <AppointmentSlotPicker
              lang={lang}
              selectedDate={selectedDate}
              selectedSlotId={selectedSlotId}
              bookedSlots={bookedSlots}
              onSelectDate={onSelectDate}
              onSelectSlot={onPickSlotAndBook}
            />
          </div>
        </div>
      </section>
    </>
  );
};
