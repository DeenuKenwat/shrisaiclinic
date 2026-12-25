import React, { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Clock, Lock, Sun, Sunset } from 'lucide-react';
import type { Language } from '../data/clinicContent';
import {
  formatLocalIsoDate,
  formatReadableDate,
  getSlotsForDate,
  getUpcomingDates,
  makeSlotKey,
  parseLocalIsoDate,
  type BookedSlotsMap,
  type SessionKey,
} from '../utils/appointmentSlots';

interface AppointmentSlotPickerProps {
  lang: Language;
  selectedDate: string;
  selectedSlotId: string;
  bookedSlots: BookedSlotsMap;
  onSelectDate: (dateIso: string) => void;
  onSelectSlot: (slotId: string) => void;
  compact?: boolean;
  dateLabel?: string;
  timeLabel?: string;
  slotError?: string;
}

export const AppointmentSlotPicker: React.FC<AppointmentSlotPickerProps> = ({
  lang,
  selectedDate,
  selectedSlotId,
  bookedSlots,
  onSelectDate,
  onSelectSlot,
  compact = false,
  dateLabel,
  timeLabel,
  slotError,
}) => {
  const todayIso = useMemo(() => formatLocalIsoDate(new Date()), []);
  const upcomingDates = useMemo(() => getUpcomingDates(7), []);
  const slotsForDate = useMemo(() => getSlotsForDate(selectedDate), [selectedDate]);
  const isSunday = useMemo(
    () => parseLocalIsoDate(selectedDate).getDay() === 0,
    [selectedDate]
  );

  const [activeSession, setActiveSession] = useState<SessionKey>('morning');

  // Reset to morning when Sunday is selected (since Sunday has morning OPD only)
  useEffect(() => {
    if (isSunday && activeSession === 'evening') {
      setActiveSession('morning');
    }
  }, [isSunday, activeSession]);

  // If the selected slot belongs to evening/morning, switch session tab to reveal it
  useEffect(() => {
    if (!selectedSlotId) return;
    const match = slotsForDate.find((s) => s.id === selectedSlotId);
    if (match && match.session !== activeSession) {
      setActiveSession(match.session);
    }
  }, [selectedSlotId, slotsForDate, activeSession]);

  const morningSlots = useMemo(
    () => slotsForDate.filter((s) => s.session === 'morning'),
    [slotsForDate]
  );
  const eveningSlots = useMemo(
    () => slotsForDate.filter((s) => s.session === 'evening'),
    [slotsForDate]
  );

  const visibleSlots = activeSession === 'morning' ? morningSlots : eveningSlots;

  const morningOpenCount = morningSlots.filter(
    (s) => !bookedSlots[makeSlotKey(selectedDate, s.id)]
  ).length;
  const eveningOpenCount = eveningSlots.filter(
    (s) => !bookedSlots[makeSlotKey(selectedDate, s.id)]
  ).length;

  const isCustomDate = !upcomingDates.some((d) => d.iso === selectedDate);

  const labels = {
    dateTitle:
      dateLabel ??
      (lang === 'hi' ? 'अपॉइंटमेंट की तारीख चुनें *' : 'Select Appointment Date *'),
    otherDate: lang === 'hi' ? 'अन्य तारीख' : 'Other date',
    timeTitle:
      timeLabel ??
      (lang === 'hi'
        ? '5-मिनट का पसंदीदा समय स्लॉट चुनें *'
        : 'Select 5-Minute Time Slot *'),
    morning:
      lang === 'hi'
        ? isSunday
          ? 'रविवार सुबह (9:00 – 1:00)'
          : 'सुबह (8:30 – 1:30)'
        : isSunday
          ? 'Sun Morning (9:00 – 1:00)'
          : 'Morning (8:30 – 1:30)',
    evening: lang === 'hi' ? 'शाम (4:30 – 9:00)' : 'Evening (4:30 – 9:00)',
    openWord: lang === 'hi' ? 'उपलब्ध' : 'open',
    bookedTag: lang === 'hi' ? 'बुक (Booked)' : 'Booked',
    availableHint:
      lang === 'hi'
        ? 'हर स्लॉट 5 मिनट का है • बुक किया गया समय "Booked" दिखेगा'
        : '5-min intervals • Booked slots are marked "Booked"',
  };

  return (
    <div className="space-y-4 min-w-0">
      {/* Date Selection */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#141C1A]">
            <CalendarDays className="h-4 w-4 text-[#196A57]" aria-hidden="true" />
            <span>{labels.dateTitle}</span>
          </span>

          <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0D4A3E] cursor-pointer">
            <span>{labels.otherDate}:</span>
            <input
              type="date"
              min={todayIso}
              value={selectedDate}
              aria-label={labels.otherDate}
              onChange={(e) => {
                if (e.target.value && e.target.value >= todayIso) {
                  onSelectDate(e.target.value);
                }
              }}
              className="rounded-lg border border-[#0D4A3E]/20 bg-[#FAFDFB] px-2 py-1 text-xs font-semibold text-[#141C1A] focus:border-[#0D4A3E] focus:outline-none focus:ring-2 focus:ring-[#0D4A3E]/20"
            />
          </label>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1.5 -mx-0.5 px-0.5">
          {upcomingDates.map((d) => {
            const selected = selectedDate === d.iso;
            return (
              <button
                key={d.iso}
                type="button"
                onClick={() => onSelectDate(d.iso)}
                aria-pressed={selected}
                className={`flex min-h-[54px] shrink-0 flex-col items-center justify-center rounded-xl border px-3 py-1.5 text-center transition-all cursor-pointer ${
                  selected
                    ? 'bg-[#0D4A3E] text-white border-[#0D4A3E] shadow-xs'
                    : 'bg-[#FAFDFB] text-[#141C1A] border-[#0D4A3E]/15 hover:bg-[#EFF5F0]'
                }`}
              >
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wide ${
                    selected ? 'text-[#A7F3D0]' : 'text-[#196A57]'
                  }`}
                >
                  {lang === 'hi'
                    ? d.badgeHi ?? d.dayShortHi
                    : d.badgeEn ?? d.dayShortEn}
                </span>
                <span className="text-xs font-bold whitespace-nowrap mt-0.5">
                  {lang === 'hi' ? d.dateLabelHi : d.dateLabelEn}
                </span>
              </button>
            );
          })}

          {isCustomDate && (
            <div className="flex min-h-[54px] shrink-0 flex-col items-center justify-center rounded-xl border border-[#0D4A3E] bg-[#0D4A3E] px-3 py-1.5 text-white shadow-xs">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-[#A7F3D0]">
                {labels.otherDate}
              </span>
              <span className="text-xs font-bold whitespace-nowrap mt-0.5">
                {formatReadableDate(selectedDate, lang)}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Session Tabs & 5-Minute Time Slot Grid */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#141C1A]">
            <Clock className="h-4 w-4 text-[#196A57]" aria-hidden="true" />
            <span>{labels.timeTitle}</span>
          </span>
          <span className="text-[11px] font-medium text-[#4F5D58]">
            {labels.availableHint}
          </span>
        </div>

        {/* Morning / Evening Session Selector */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 mb-2.5">
          <button
            type="button"
            onClick={() => setActiveSession('morning')}
            aria-pressed={activeSession === 'morning'}
            className={`flex min-h-[42px] items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
              activeSession === 'morning'
                ? 'bg-[#EFF5F0] text-[#0D4A3E] border-[#0D4A3E] ring-1 ring-[#0D4A3E]/25'
                : 'bg-white text-[#4F5D58] border-[#0D4A3E]/15 hover:bg-[#FAFDFB]'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{labels.morning}</span>
            </span>
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#0D4A3E] border border-[#0D4A3E]/10 tabular-nums">
              {morningOpenCount} {labels.openWord}
            </span>
          </button>

          {!isSunday && (
            <button
              type="button"
              onClick={() => setActiveSession('evening')}
              aria-pressed={activeSession === 'evening'}
              className={`flex min-h-[42px] items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                activeSession === 'evening'
                  ? 'bg-[#EFF5F0] text-[#0D4A3E] border-[#0D4A3E] ring-1 ring-[#0D4A3E]/25'
                  : 'bg-white text-[#4F5D58] border-[#0D4A3E]/15 hover:bg-[#FAFDFB]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <Sunset className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{labels.evening}</span>
              </span>
              <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#0D4A3E] border border-[#0D4A3E]/10 tabular-nums">
                {eveningOpenCount} {labels.openWord}
              </span>
            </button>
          )}
        </div>

        {/* 5-Minute Time Slots Grid */}
        <div
          className={`grid gap-2 overflow-y-auto rounded-2xl border border-[#0D4A3E]/12 bg-[#FAFDFB] p-2.5 ${
            compact
              ? 'max-h-[196px] grid-cols-3 sm:grid-cols-3'
              : 'max-h-[260px] grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8'
          }`}
        >
          {visibleSlots.map((slot) => {
            const key = makeSlotKey(selectedDate, slot.id);
            const isBooked = Boolean(bookedSlots[key]);
            const isSelected = !isBooked && selectedSlotId === slot.id;
            const timeText = lang === 'hi' ? slot.labelHi : slot.labelEn;

            return (
              <button
                key={slot.id}
                type="button"
                disabled={isBooked}
                aria-disabled={isBooked}
                aria-pressed={isSelected}
                aria-label={
                  isBooked ? `${timeText} - ${labels.bookedTag}` : timeText
                }
                onClick={() => {
                  if (!isBooked) onSelectSlot(slot.id);
                }}
                className={`flex min-h-[46px] flex-col items-center justify-center rounded-xl border px-1.5 py-1.5 text-center transition-all ${
                  isBooked
                    ? 'border-[#E5E7EB] bg-[#F3F4F6] text-[#6B7280] cursor-not-allowed opacity-90'
                    : isSelected
                      ? 'border-[#0D4A3E] bg-[#0D4A3E] text-white shadow-xs cursor-pointer'
                      : 'border-[#0D4A3E]/15 bg-white text-[#141C1A] hover:border-[#0D4A3E] hover:bg-[#EFF5F0] cursor-pointer'
                }`}
              >
                <span
                  className={`text-xs font-bold tabular-nums leading-tight ${
                    isBooked ? 'line-through decoration-[#9CA3AF]' : ''
                  }`}
                >
                  {timeText}
                </span>
                {isBooked && (
                  <span className="mt-0.5 inline-flex items-center gap-0.5 rounded-full bg-red-100 px-1.5 py-0.2 text-[10px] font-bold tracking-tight text-red-700">
                    <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>Booked</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {slotError && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
            {slotError}
          </p>
        )}
      </div>
    </div>
  );
};
