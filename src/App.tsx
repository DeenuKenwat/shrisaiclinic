import { useCallback, useEffect, useState } from 'react';
import { CONTENT, type Language } from './data/clinicContent';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { MetricsBanner } from './components/MetricsBanner';
import { WhyChooseAndSteps } from './components/WhyChooseAndSteps';
import { AddressSection } from './components/AddressSection';
import { MissionFooter } from './components/MissionFooter';
import { WhatsAppBot } from './components/WhatsAppBot';
import { supabase } from './lib/supabase';
import {
  createAppointmentInSupabase,
  fetchBookedSlotsFromSupabase,
  formatLocalIsoDate,
  loadBookedSlots,
  makeSlotKey,
  saveBookedSlots,
  type BookedSlotsMap,
  type CreateAppointmentResult,
} from './utils/appointmentSlots';

export interface BookAppointmentParams {
  dateIso: string;
  slotId: string;
  patientName: string;
  patientAge: number;
  patientPhone: string;
  healthProblem: string;
}

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [botOpen, setBotOpen] = useState(false);
  const [preselectedProblem, setPreselectedProblem] = useState<
    string | undefined
  >(undefined);
  const [selectedDate, setSelectedDate] = useState<string>(() =>
    formatLocalIsoDate(new Date())
  );
  const [selectedSlotId, setSelectedSlotId] = useState<string>('');
  const [bookedSlots, setBookedSlots] = useState<BookedSlotsMap>(() =>
    loadBookedSlots()
  );

  const content = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  }, [lang]);

  const refreshBookedSlots = useCallback(async () => {
    const todayIso = formatLocalIsoDate(new Date());
    const remoteMap = await fetchBookedSlotsFromSupabase(todayIso);
    if (remoteMap !== null) {
      setBookedSlots(remoteMap);
      saveBookedSlots(remoteMap);
    }
  }, []);

  // Load initial booked slots from Supabase and subscribe to live slot changes
  useEffect(() => {
    void refreshBookedSlots();

    if (!supabase) return;

    const channel = supabase
      .channel('public-booked-slots')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'booked_slots' },
        (payload) => {
          if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {
            const row = payload.new as {
              appointment_date?: string;
              time_slot?: string;
              created_at?: string;
            };
            if (row.appointment_date && row.time_slot) {
              const key = makeSlotKey(row.appointment_date, row.time_slot);
              setBookedSlots((prev) => {
                const next: BookedSlotsMap = {
                  ...prev,
                  [key]: { bookedAt: row.created_at ?? new Date().toISOString() },
                };
                saveBookedSlots(next);
                return next;
              });
            }
          } else if (payload.eventType === 'DELETE') {
            const oldRow = payload.old as {
              appointment_date?: string;
              time_slot?: string;
            };
            if (oldRow.appointment_date && oldRow.time_slot) {
              const key = makeSlotKey(oldRow.appointment_date, oldRow.time_slot);
              setBookedSlots((prev) => {
                const next = { ...prev };
                delete next[key];
                saveBookedSlots(next);
                return next;
              });
            }
          }
        }
      )
      .subscribe();

    return () => {
      void supabase?.removeChannel(channel);
    };
  }, [refreshBookedSlots]);

  const handleOpenBot = (problem?: string) => {
    setPreselectedProblem(problem);
    setBotOpen(true);
  };

  const handleSelectDate = (dateIso: string) => {
    setSelectedDate(dateIso);
    if (selectedSlotId && bookedSlots[makeSlotKey(dateIso, selectedSlotId)]) {
      setSelectedSlotId('');
    }
  };

  const handlePickSlotAndBook = (slotId: string) => {
    setSelectedSlotId(slotId);
    setBotOpen(true);
  };

  const handleBookSlot = async (
    params: BookAppointmentParams
  ): Promise<CreateAppointmentResult> => {
    const result = await createAppointmentInSupabase({
      appointmentDate: params.dateIso,
      timeSlot: params.slotId,
      patientName: params.patientName,
      patientAge: params.patientAge,
      patientPhone: params.patientPhone,
      healthProblem: params.healthProblem,
      language: lang,
    });

    if (!result.ok) {
      if (result.code === 'already_booked') {
        await refreshBookedSlots();
        setSelectedSlotId('');
      }
      return result;
    }

    const key = makeSlotKey(params.dateIso, params.slotId);
    setBookedSlots((prev) => {
      const next: BookedSlotsMap = {
        ...prev,
        [key]: {
          bookedAt: new Date().toISOString(),
          patientName: params.patientName,
        },
      };
      saveBookedSlots(next);
      return next;
    });
    setSelectedSlotId('');
    return { ok: true };
  };

  return (
    <div className="min-h-dvh overflow-x-clip bg-white text-[#141C1A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#0D4A3E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar
        lang={lang}
        onToggleLang={setLang}
        content={content}
        onOpenBot={handleOpenBot}
      />

      <main id="main-content">
        <Hero content={content} onOpenBot={handleOpenBot} />
        <ServicesSection content={content} onOpenBot={handleOpenBot} />
        <AboutSection content={content} onOpenBot={handleOpenBot} />
        <MetricsBanner content={content} />
        <WhyChooseAndSteps
          lang={lang}
          content={content}
          selectedDate={selectedDate}
          selectedSlotId={selectedSlotId}
          bookedSlots={bookedSlots}
          onSelectDate={handleSelectDate}
          onPickSlotAndBook={handlePickSlotAndBook}
          onOpenBot={handleOpenBot}
        />
        <AddressSection content={content} />
      </main>

      <MissionFooter content={content} onOpenBot={handleOpenBot} />

      <WhatsAppBot
        isOpen={botOpen}
        onOpen={() => setBotOpen(true)}
        onClose={() => setBotOpen(false)}
        lang={lang}
        onToggleLang={setLang}
        content={content}
        initialProblem={preselectedProblem}
        selectedDate={selectedDate}
        selectedSlotId={selectedSlotId}
        bookedSlots={bookedSlots}
        onSelectDate={handleSelectDate}
        onSelectSlot={setSelectedSlotId}
        onBookSlot={handleBookSlot}
      />
    </div>
  );
}

export default App;
