import React, { useEffect, useRef, useState } from 'react';
import {
  CalendarCheck2,
  Check,
  Copy,
  ExternalLink,
  Loader2,
  MessageCircle,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import {
  CLINIC_CONFIG,
  type Language,
  type LocalizedContent,
} from '../data/clinicContent';
import type { BookAppointmentParams } from '../App';
import {
  formatReadableDate,
  getSlotLabel,
  makeSlotKey,
  type BookedSlotsMap,
  type CreateAppointmentResult,
} from '../utils/appointmentSlots';
import { AppointmentSlotPicker } from './AppointmentSlotPicker';

interface WhatsAppBotProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  lang: Language;
  onToggleLang: (lang: Language) => void;
  content: LocalizedContent;
  initialProblem?: string;
  selectedDate: string;
  selectedSlotId: string;
  bookedSlots: BookedSlotsMap;
  onSelectDate: (dateIso: string) => void;
  onSelectSlot: (slotId: string) => void;
  onBookSlot: (params: BookAppointmentParams) => Promise<CreateAppointmentResult>;
}

interface FormState {
  name: string;
  age: string;
  phone: string;
  problem: string;
}

interface FormErrors {
  name?: string;
  age?: string;
  phone?: string;
  time?: string;
  problem?: string;
  submit?: string;
}

export const WhatsAppBot: React.FC<WhatsAppBotProps> = ({
  isOpen,
  onOpen,
  onClose,
  lang,
  onToggleLang,
  content,
  initialProblem,
  selectedDate,
  selectedSlotId,
  bookedSlots,
  onSelectDate,
  onSelectSlot,
  onBookSlot,
}) => {
  const { bot } = content;
  const [form, setForm] = useState<FormState>({
    name: '',
    age: '',
    phone: '',
    problem: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    dateLabel: string;
    timeLabel: string;
  } | null>(null);
  const [formattedMessage, setFormattedMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  // Sync preselected service/problem when opened from a card
  useEffect(() => {
    if (isOpen && initialProblem) {
      setForm((prev) => ({
        ...prev,
        problem: initialProblem,
      }));
      setErrors((prev) => ({ ...prev, problem: undefined, submit: undefined }));
      setSubmittedUrl(null);
    }
  }, [isOpen, initialProblem]);

  // Reset confirmation view whenever user selects a new open slot
  useEffect(() => {
    if (selectedSlotId) {
      setErrors((prev) => ({ ...prev, time: undefined, submit: undefined }));
      setSubmittedUrl(null);
      setSubmittedSummary(null);
    }
  }, [selectedSlotId, selectedDate]);

  // Focus management & Escape key handling
  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) {
        onClose();
        openerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isSubmitting, onClose]);

  const normalizePhoneDigits = (raw: string): string => {
    const digits = raw.replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) {
      return digits.slice(2);
    }
    if (digits.length === 11 && digits.startsWith('0')) {
      return digits.slice(1);
    }
    return digits;
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedName = form.name.trim();
    const ageNum = Number(form.age.trim());
    const phoneDigits = normalizePhoneDigits(form.phone);

    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.name = bot.errors.name;
    }
    if (!form.age.trim() || Number.isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      nextErrors.age = bot.errors.age;
    }
    if (phoneDigits.length !== 10) {
      nextErrors.phone = bot.errors.phone;
    }
    if (!selectedSlotId) {
      nextErrors.time = bot.errors.time;
    } else if (bookedSlots[makeSlotKey(selectedDate, selectedSlotId)]) {
      nextErrors.time = bot.errors.alreadyBooked;
    }
    if (!form.problem.trim() || form.problem.trim().length < 2) {
      nextErrors.problem = bot.errors.problem;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppMessage = (dateLabel: string, timeLabel: string): string => {
    const cleanPhone = normalizePhoneDigits(form.phone);
    if (lang === 'hi') {
      return [
        `*नया अपॉइंटमेंट अनुरोध - श्री साईं क्लिनिक एंड मेडिकल*`,
        `डॉक्टर: डॉ. जितेंद्र देवांगन`,
        ``,
        `• *मरीज का नाम:* ${form.name.trim()}`,
        `• *उम्र:* ${form.age.trim()} वर्ष`,
        `• *मोबाइल नंबर:* ${cleanPhone}`,
        `• *तारीख:* ${dateLabel}`,
        `• *चुना गया समय (5-मिनट स्लॉट):* ${timeLabel}`,
        `• *स्वास्थ्य समस्या:* ${form.problem.trim()}`,
        ``,
        `(क्लिनिक वेबसाइट व्हाट्सएप बॉट द्वारा भेजा गया)`,
      ].join('\n');
    }

    return [
      `*New Appointment Request - Shri Sai Clinic & Medical*`,
      `Doctor: Dr. Jitendra Dewangan`,
      ``,
      `• *Patient Name:* ${form.name.trim()}`,
      `• *Age:* ${form.age.trim()} years`,
      `• *Mobile:* ${cleanPhone}`,
      `• *Appointment Date:* ${dateLabel}`,
      `• *Selected Time Slot (5-min):* ${timeLabel}`,
      `• *Health Problem:* ${form.problem.trim()}`,
      ``,
      `(Sent via Clinic Website WhatsApp Bot)`,
    ].join('\n');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !validate()) return;

    setIsSubmitting(true);
    setErrors((prev) => ({ ...prev, submit: undefined }));

    const cleanPhone = normalizePhoneDigits(form.phone);
    const trimmedName = form.name.trim();
    const trimmedProblem = form.problem.trim();
    const ageNum = Number(form.age.trim());

    const result = await onBookSlot({
      dateIso: selectedDate,
      slotId: selectedSlotId,
      patientName: trimmedName,
      patientAge: ageNum,
      patientPhone: cleanPhone,
      healthProblem: trimmedProblem,
    });

    setIsSubmitting(false);

    if (!result.ok) {
      if (result.code === 'already_booked') {
        setErrors((prev) => ({ ...prev, time: bot.errors.alreadyBooked }));
      } else {
        setErrors((prev) => ({ ...prev, submit: bot.errors.saveFailed }));
      }
      return;
    }

    const dateLabel = formatReadableDate(selectedDate, lang);
    const timeLabel = getSlotLabel(selectedSlotId, selectedDate, lang);
    const message = buildWhatsAppMessage(dateLabel, timeLabel);
    const url = `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    setSubmittedSummary({ dateLabel, timeLabel });
    setFormattedMessage(message);
    setSubmittedUrl(url);
    setCopied(false);

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    if (!formattedMessage) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be restricted in some browsers; fallback gracefully
    }
  };

  const handleClose = () => {
    if (isSubmitting) return;
    if (submittedUrl) {
      setSubmittedUrl(null);
      setSubmittedSummary(null);
    }
    onClose();
    openerRef.current?.focus();
  };

  const handleBookAnother = () => {
    setSubmittedUrl(null);
    setSubmittedSummary(null);
    onSelectSlot('');
  };

  return (
    <>
      {/* Floating Always-Accessible Bottom-Right WhatsApp Bot Trigger */}
      {!isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5">
          <div className="relative">
            <span
              className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#16A34A]"
              aria-hidden="true"
            />
            <button
              ref={openerRef}
              type="button"
              onClick={onOpen}
              aria-label={bot.floatingTooltip}
              className="relative flex h-14 w-14 sm:h-auto sm:w-auto sm:min-h-[54px] items-center justify-center sm:justify-start gap-2.5 rounded-full bg-[#15803D] hover:bg-[#166534] sm:pl-4 sm:pr-5 sm:py-3 text-white shadow-xl shadow-[#15803D]/35 transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A3E] focus-visible:ring-offset-2"
            >
              <MessageCircle
                className="h-6 w-6 shrink-0 fill-white/15"
                aria-hidden="true"
              />
              <span className="hidden sm:inline font-display text-sm font-bold tracking-tight whitespace-nowrap">
                {bot.floatingLabel}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Modal / Chat Sheet */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-end sm:justify-end bg-black/40 backdrop-blur-[2px] sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="whatsapp-bot-title"
            className="animate-fade-in-up flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[28px] sm:rounded-[28px] bg-white shadow-2xl border border-[#0D4A3E]/15 sm:max-w-[460px]"
          >
            {/* Bot Header */}
            <div className="flex items-center justify-between gap-2 bg-[#0D4A3E] px-4 py-3.5 sm:px-5 sm:py-4 text-white shrink-0">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="relative shrink-0">
                  <img
                    src="/images/doctor-jitendra.jpg"
                    alt={content.doctorName}
                    width={42}
                    height={42}
                    className="h-10 w-10 sm:h-11 sm:w-11 rounded-full object-cover object-top border-2 border-white/80"
                  />
                  <span
                    className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-[#4ADE80] ring-2 ring-[#0D4A3E]"
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <h2
                    id="whatsapp-bot-title"
                    className="font-display text-sm sm:text-base font-bold leading-tight truncate"
                  >
                    {bot.title}
                  </h2>
                  <p className="text-[11px] sm:text-xs text-white/85 truncate mt-0.5 flex items-center gap-1">
                    <span>{bot.subtitle}</span>
                    <span aria-hidden="true">•</span>
                    <span className="text-[#86EFAC] font-medium">
                      {bot.onlineLabel}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => onToggleLang(lang === 'en' ? 'hi' : 'en')}
                  className="min-h-[34px] rounded-full bg-white/15 px-2.5 text-xs font-semibold text-white hover:bg-white/25 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {lang === 'en' ? 'हिंदी' : 'EN'}
                </button>
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleClose}
                  aria-label="Close appointment assistant"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-4 space-y-4">
              {/* Bot Greeting Chat Bubble */}
              <div className="rounded-2xl rounded-tl-sm bg-[#EFF5F0] px-4 py-3 text-xs sm:text-sm leading-relaxed text-[#141C1A] border border-[#0D4A3E]/8">
                {bot.greeting}
              </div>

              {submittedUrl ? (
                /* Confirmation View */
                <div className="space-y-4 py-1">
                  <div className="rounded-2xl border border-[#16A34A]/25 bg-[#F0FDF4] p-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-[#15803D]">
                      <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-base font-bold">
                        {bot.successTitle}
                      </h3>
                    </div>

                    {submittedSummary && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 border border-[#16A34A]/20">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141C1A]">
                          <CalendarCheck2
                            className="h-4 w-4 text-[#15803D]"
                            aria-hidden="true"
                          />
                          <span>
                            {submittedSummary.dateLabel} •{' '}
                            {submittedSummary.timeLabel}
                          </span>
                        </span>
                        <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-bold text-red-700">
                          {bot.successSlotBadge}
                        </span>
                      </div>
                    )}

                    <p className="text-xs sm:text-sm text-[#14532D] leading-relaxed">
                      {bot.successBody}
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-2xl bg-[#F7FAF7] p-3.5 text-xs text-[#4F5D58] border border-[#0D4A3E]/10 font-sans leading-relaxed">
                    {formattedMessage}
                  </pre>

                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm sm:text-base font-bold text-white shadow-md hover:bg-[#166534] transition-colors"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>{bot.openAgainButton}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#0D4A3E]/20 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#0D4A3E] hover:bg-[#EFF5F0] cursor-pointer"
                    >
                      {copied ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>{copied ? bot.copiedLabel : bot.copyButton}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleBookAnother}
                      className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#0D4A3E]/20 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#4F5D58] hover:bg-[#EFF5F0] cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>{bot.bookAnotherButton}</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Form View */
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Patient Name */}
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-xs sm:text-sm font-semibold text-[#141C1A] mb-1.5"
                    >
                      {bot.nameLabel}
                    </label>
                    <input
                      ref={nameInputRef}
                      id="patient-name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name)
                          setErrors({ ...errors, name: undefined });
                      }}
                      placeholder={bot.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className="min-h-[46px] w-full rounded-xl border border-[#0D4A3E]/20 bg-[#FAFDFB] px-3.5 py-2.5 text-base text-[#141C1A] placeholder:text-[#75847E] focus:border-[#0D4A3E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D4A3E]/20"
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        role="alert"
                        className="mt-1 text-xs font-medium text-red-600"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Age & Mobile Side-by-Side */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                    <div className="sm:col-span-4">
                      <label
                        htmlFor="patient-age"
                        className="block text-xs sm:text-sm font-semibold text-[#141C1A] mb-1.5"
                      >
                        {bot.ageLabel}
                      </label>
                      <input
                        id="patient-age"
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={120}
                        value={form.age}
                        onChange={(e) => {
                          setForm({ ...form, age: e.target.value });
                          if (errors.age)
                            setErrors({ ...errors, age: undefined });
                        }}
                        placeholder={bot.agePlaceholder}
                        aria-invalid={Boolean(errors.age)}
                        aria-describedby={errors.age ? 'error-age' : undefined}
                        className="min-h-[46px] w-full rounded-xl border border-[#0D4A3E]/20 bg-[#FAFDFB] px-3.5 py-2.5 text-base text-[#141C1A] placeholder:text-[#75847E] focus:border-[#0D4A3E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D4A3E]/20"
                      />
                      {errors.age && (
                        <p
                          id="error-age"
                          role="alert"
                          className="mt-1 text-xs font-medium text-red-600"
                        >
                          {errors.age}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-8">
                      <label
                        htmlFor="patient-phone"
                        className="block text-xs sm:text-sm font-semibold text-[#141C1A] mb-1.5"
                      >
                        {bot.phoneLabel}
                      </label>
                      <input
                        id="patient-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone)
                            setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder={bot.phonePlaceholder}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? 'error-phone' : undefined
                        }
                        className="min-h-[46px] w-full rounded-xl border border-[#0D4A3E]/20 bg-[#FAFDFB] px-3.5 py-2.5 text-base text-[#141C1A] placeholder:text-[#75847E] focus:border-[#0D4A3E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D4A3E]/20"
                      />
                      {errors.phone && (
                        <p
                          id="error-phone"
                          role="alert"
                          className="mt-1 text-xs font-medium text-red-600"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Specific Date & 5-Minute Time Slot Selector */}
                  <AppointmentSlotPicker
                    compact
                    lang={lang}
                    selectedDate={selectedDate}
                    selectedSlotId={selectedSlotId}
                    bookedSlots={bookedSlots}
                    onSelectDate={onSelectDate}
                    onSelectSlot={(slotId) => {
                      onSelectSlot(slotId);
                      if (errors.time) setErrors({ ...errors, time: undefined });
                    }}
                    dateLabel={bot.dateLabel}
                    timeLabel={bot.timeLabel}
                    slotError={errors.time}
                  />

                  {/* Health Problem Quick Chips + Custom Input */}
                  <div>
                    <label
                      htmlFor="patient-problem"
                      className="block text-xs sm:text-sm font-semibold text-[#141C1A] mb-2"
                    >
                      {bot.problemLabel}
                    </label>
                    <div className="flex flex-wrap gap-1.5 mb-2.5">
                      {bot.problemChips.map((chip) => {
                        const active = form.problem === chip;
                        return (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => {
                              setForm({ ...form, problem: chip });
                              if (errors.problem)
                                setErrors({ ...errors, problem: undefined });
                            }}
                            className={`min-h-[34px] rounded-full px-3 py-1 text-xs font-medium border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#196A57] text-white border-[#196A57]'
                                : 'bg-[#EFF5F0] text-[#0D4A3E] border-[#0D4A3E]/10 hover:bg-[#DCE8E0]'
                            }`}
                          >
                            {chip}
                          </button>
                        );
                      })}
                    </div>
                    <textarea
                      id="patient-problem"
                      rows={2}
                      value={form.problem}
                      onChange={(e) => {
                        setForm({ ...form, problem: e.target.value });
                        if (errors.problem)
                          setErrors({ ...errors, problem: undefined });
                      }}
                      placeholder={bot.problemPlaceholder}
                      aria-invalid={Boolean(errors.problem)}
                      aria-describedby={
                        errors.problem ? 'error-problem' : undefined
                      }
                      className="w-full rounded-xl border border-[#0D4A3E]/20 bg-[#FAFDFB] px-3.5 py-2.5 text-base text-[#141C1A] placeholder:text-[#75847E] focus:border-[#0D4A3E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D4A3E]/20"
                    />
                    {errors.problem && (
                      <p
                        id="error-problem"
                        role="alert"
                        className="mt-1 text-xs font-medium text-red-600"
                      >
                        {errors.problem}
                      </p>
                    )}
                  </div>

                  {errors.submit && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                    >
                      {errors.submit}
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-1 space-y-2 pb-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-base font-bold text-white shadow-lg shadow-[#15803D]/25 transition-all hover:bg-[#166534] active:scale-[0.99] cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A3E] focus-visible:ring-offset-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>{bot.submittingButton}</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>{bot.submitButton}</span>
                        </>
                      )}
                    </button>
                    <p className="text-center text-[11px] text-[#75847E]">
                      {bot.privacyHint}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
