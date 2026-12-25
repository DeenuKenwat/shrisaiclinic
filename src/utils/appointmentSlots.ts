import type { Language } from '../data/clinicContent';
import { supabase } from '../lib/supabase';

export type SessionKey = 'morning' | 'evening';

export interface TimeSlot {
  id: string; // "HH:MM" 24-hour key, e.g. "08:35"
  session: SessionKey;
  labelEn: string; // e.g. "8:35 AM"
  labelHi: string; // e.g. "8:35 AM"
}

export interface DateOption {
  iso: string; // "YYYY-MM-DD"
  dayShortEn: string;
  dayShortHi: string;
  dateLabelEn: string;
  dateLabelHi: string;
  badgeEn?: string;
  badgeHi?: string;
  isSunday: boolean;
}

export interface BookedSlotRecord {
  bookedAt: string;
  patientName?: string;
}

export type BookedSlotsMap = Record<string, BookedSlotRecord>;

const STORAGE_KEY = 'shri_sai_booked_slots_v1';

export function makeSlotKey(dateIso: string, slotId: string): string {
  return `${dateIso}__${slotId}`;
}

export function formatLocalIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseLocalIsoDate(dateIso: string): Date {
  const [y, m, d] = dateIso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function formatReadableDate(dateIso: string, lang: Language): string {
  const date = parseLocalIsoDate(dateIso);
  return date.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getUpcomingDates(count = 7): DateOption[] {
  const today = new Date();
  const options: DateOption[] = [];

  for (let i = 0; i < count; i += 1) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    const iso = formatLocalIsoDate(d);
    const isSunday = d.getDay() === 0;

    options.push({
      iso,
      dayShortEn: d.toLocaleDateString('en-IN', { weekday: 'short' }),
      dayShortHi: d.toLocaleDateString('hi-IN', { weekday: 'short' }),
      dateLabelEn: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      dateLabelHi: d.toLocaleDateString('hi-IN', { day: 'numeric', month: 'short' }),
      badgeEn: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : undefined,
      badgeHi: i === 0 ? 'आज' : i === 1 ? 'कल' : undefined,
      isSunday,
    });
  }

  return options;
}

function format12Hour(totalMinutes: number): string {
  const hours24 = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${String(mins).padStart(2, '0')} ${period}`;
}

function generateIntervalSlots(
  startHour: number,
  startMin: number,
  endHour: number,
  endMin: number,
  session: SessionKey
): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const startTotal = startHour * 60 + startMin;
  const endTotal = endHour * 60 + endMin;

  for (let mins = startTotal; mins < endTotal; mins += 5) {
    const h24 = String(Math.floor(mins / 60)).padStart(2, '0');
    const m = String(mins % 60).padStart(2, '0');
    const formatted = format12Hour(mins);
    slots.push({
      id: `${h24}:${m}`,
      session,
      labelEn: formatted,
      labelHi: formatted,
    });
  }

  return slots;
}

/**
 * Generates 5-minute interval appointment slots matching Shri Sai Clinic & Medical's schedule:
 * - Mon–Sat: Morning 8:30 AM – 1:30 PM (8:30..13:25) & Evening 4:30 PM – 9:00 PM (16:30..20:55)
 * - Sunday: Morning 9:00 AM – 1:00 PM (9:00..12:55)
 */
export function getSlotsForDate(dateIso: string): TimeSlot[] {
  const date = parseLocalIsoDate(dateIso);
  const isSunday = date.getDay() === 0;

  if (isSunday) {
    return generateIntervalSlots(9, 0, 13, 0, 'morning');
  }

  return [
    ...generateIntervalSlots(8, 30, 13, 30, 'morning'),
    ...generateIntervalSlots(16, 30, 21, 0, 'evening'),
  ];
}

export function getSlotLabel(slotId: string, dateIso: string, lang: Language): string {
  const slots = getSlotsForDate(dateIso);
  const match = slots.find((s) => s.id === slotId);
  if (match) {
    return lang === 'hi' ? match.labelHi : match.labelEn;
  }
  const [hStr, mStr] = slotId.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (!Number.isNaN(h) && !Number.isNaN(m)) {
    return format12Hour(h * 60 + m);
  }
  return slotId;
}

export function loadBookedSlots(): BookedSlotsMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveBookedSlots(map: BookedSlotsMap): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors in private browsing modes
  }
}

export async function fetchBookedSlotsFromSupabase(
  fromDateIso: string
): Promise<BookedSlotsMap | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('booked_slots')
    .select('appointment_date, time_slot, created_at')
    .gte('appointment_date', fromDateIso);

  if (error) {
    console.error('Failed to fetch booked slots from Supabase:', error.message);
    return null;
  }

  const nextMap: BookedSlotsMap = {};
  for (const row of data ?? []) {
    nextMap[makeSlotKey(row.appointment_date, row.time_slot)] = {
      bookedAt: row.created_at,
    };
  }
  return nextMap;
}

export interface CreateAppointmentInput {
  appointmentDate: string;
  timeSlot: string;
  patientName: string;
  patientAge: number;
  patientPhone: string;
  healthProblem: string;
  language: Language;
}

export type CreateAppointmentResult =
  | { ok: true }
  | { ok: false; code: 'already_booked' | 'error'; message: string };

export async function createAppointmentInSupabase(
  input: CreateAppointmentInput
): Promise<CreateAppointmentResult> {
  if (!supabase) {
    return {
      ok: false,
      code: 'error',
      message: 'Supabase client is not configured.',
    };
  }

  const { error } = await supabase.from('appointments').insert({
    appointment_date: input.appointmentDate,
    time_slot: input.timeSlot,
    patient_name: input.patientName,
    patient_age: input.patientAge,
    patient_phone: input.patientPhone,
    health_problem: input.healthProblem,
    language: input.language,
    status: 'booked',
  });

  if (error) {
    if (error.code === '23505') {
      return {
        ok: false,
        code: 'already_booked',
        message: error.message,
      };
    }
    return {
      ok: false,
      code: 'error',
      message: error.message,
    };
  }

  return { ok: true };
}

