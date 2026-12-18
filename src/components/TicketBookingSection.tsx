import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Minus, Plus, Printer, Ticket } from 'lucide-react';
import {
  BookedTicketPass,
  TICKET_TIERS,
  TIME_SLOTS,
  TicketTier,
} from '../data/exhibitionData';
import { RevealBlock, RevealText } from './MotionPrimitives';

const STORAGE_KEY = 'art_sanctuary_booked_passes_v1';

interface OpenDateOption {
  iso: string;
  weekdayShort: string;
  weekdayFull: string;
  dateShort: string;
  dateFull: string;
}

function buildExhibitionOpenDates(): OpenDateOption[] {
  const results: OpenDateOption[] = [];
  const start = new Date('2026-03-14T12:00:00');
  const end = new Date('2026-04-12T12:00:00');

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const dayOfWeek = d.getDay();
    if (dayOfWeek === 1) continue;
    const iso = d.toISOString().slice(0, 10);
    results.push({
      iso,
      weekdayShort: d.toLocaleDateString('en-US', { weekday: 'short' }),
      weekdayFull: d.toLocaleDateString('en-US', { weekday: 'long' }),
      dateShort: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      dateFull: d.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    });
  }
  return results;
}

function parseIsoDetails(iso: string): {
  isValidRange: boolean;
  isMonday: boolean;
  weekdayFull: string;
  dateFull: string;
} {
  const parsed = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return { isValidRange: false, isMonday: false, weekdayFull: '', dateFull: '' };
  }
  const min = new Date('2026-03-14T00:00:00');
  const max = new Date('2026-04-12T23:59:59');
  const isValidRange = parsed >= min && parsed <= max;
  const isMonday = parsed.getDay() === 1;
  return {
    isValidRange,
    isMonday,
    weekdayFull: parsed.toLocaleDateString('en-US', { weekday: 'long' }),
    dateFull: parsed.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
  };
}

export const TicketBookingSection: React.FC = () => {
  const openDates = useMemo(() => buildExhibitionOpenDates(), []);
  const quickDates = useMemo(() => openDates.slice(0, 8), [openDates]);

  const [selectedDateIso, setSelectedDateIso] = useState<string>(openDates[0].iso);
  const [selectedSlotId, setSelectedSlotId] = useState<string>(TIME_SLOTS[0].id);
  const [selectedTierId, setSelectedTierId] = useState<TicketTier['id']>('general');
  const [guests, setGuests] = useState<number>(2);

  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [formError, setFormError] = useState('');

  const [confirmedPass, setConfirmedPass] = useState<BookedTicketPass | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return null;
      const parsed = JSON.parse(saved) as BookedTicketPass[];
      return parsed.length > 0 ? parsed[0] : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!confirmedPass) return;
    try {
      const existing = localStorage.getItem(STORAGE_KEY);
      const list = existing ? (JSON.parse(existing) as BookedTicketPass[]) : [];
      const deduped = [
        confirmedPass,
        ...list.filter((item) => item.reference !== confirmedPass.reference),
      ].slice(0, 5);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(deduped));
    } catch {
      // Ignore storage quota errors
    }
  }, [confirmedPass]);

  const dateDetails = useMemo(() => parseIsoDetails(selectedDateIso), [selectedDateIso]);
  const selectedSlot = useMemo(
    () => TIME_SLOTS.find((s) => s.id === selectedSlotId) ?? TIME_SLOTS[0],
    [selectedSlotId]
  );
  const selectedTier = useMemo(
    () => TICKET_TIERS.find((t) => t.id === selectedTierId) ?? TICKET_TIERS[0],
    [selectedTierId]
  );

  const totalAmount = selectedTier.price * guests;

  const handleBookPass = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!dateDetails.isValidRange) {
      setFormError('Please select a date between March 14 and April 12, 2026.');
      return;
    }
    if (dateDetails.isMonday) {
      setFormError('The gallery is closed on Mondays for conservation. Please choose Tuesday–Sunday.');
      return;
    }
    if (!visitorName.trim() || !visitorEmail.trim()) {
      setFormError('Please enter your name and email address to issue your pass.');
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const pass: BookedTicketPass = {
      reference: `TAS-2026-${randomCode}`,
      visitorName: visitorName.trim(),
      visitorEmail: visitorEmail.trim(),
      dateIso: selectedDateIso,
      dayLabel: dateDetails.weekdayFull,
      dateFormatted: dateDetails.dateFull,
      timeSlot: selectedSlot.time,
      tierName: selectedTier.name,
      guests,
      totalAmount,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setConfirmedPass(pass);
    setVisitorName('');
    setVisitorEmail('');
  };

  return (
    <section
      id="tickets"
      className="bg-[#EBE5DA] border-y border-[#D6CEC0] py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 border-b border-[#D6CEC0] pb-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <RevealText delay={0}>
              <span className="text-xs font-medium uppercase tracking-widest text-[#1F3B5C] block">
                Exhibition Passes · Timed Entry
              </span>
            </RevealText>
            <RevealText delay={80} as="h2" className="font-headline text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1D1E1C]">
              Reserve Your Gallery Visit
            </RevealText>
            <RevealText delay={160} as="p" className="text-base sm:text-[17px] text-[#4C4942] mt-1">
              Select your preferred day, calendar date, and timed entry window to experience the collection in quiet comfort.
            </RevealText>
          </div>
          <RevealText delay={200} className="text-xs text-[#4C4942] flex flex-col sm:items-end gap-1">
            <span>Open Tuesday – Sunday · 10:30 AM – 6:30 PM</span>
            <span>Closed Mondays · The Courtyard Gallery, Kala Ghoda</span>
          </RevealText>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 Columns: Day, Date, Time & Pass Selection */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Step 1: Day & Date Selection */}
            <RevealBlock delay={60}>
              <div className="bg-white border border-[#D6CEC0] rounded-[4px] p-6 sm:p-7 flex flex-col gap-5 transition-shadow duration-300 hover:shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-[#182921]" aria-hidden="true" />
                    <h3 className="font-headline text-xl font-medium text-[#1D1E1C]">
                      01. Choose Day &amp; Date
                    </h3>
                  </div>
                  <span className="text-xs text-[#4C4942]">
                    March 14 – April 12, 2026
                  </span>
                </div>

                <div
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
                  role="radiogroup"
                  aria-label="Quick select upcoming exhibition days"
                >
                  {quickDates.map((item) => {
                    const isSelected = selectedDateIso === item.iso;
                    return (
                      <button
                        key={item.iso}
                        type="button"
                        onClick={() => {
                          setSelectedDateIso(item.iso);
                          setFormError('');
                        }}
                        className={`p-3 rounded-[2px] border text-left motion-press cursor-pointer ${
                          isSelected
                            ? 'bg-[#182921] text-[#F8F5EE] border-[#182921] shadow-sm'
                            : 'bg-[#F8F5EE] text-[#1D1E1C] border-[#D6CEC0] hover:border-[#182921]'
                        }`}
                      >
                        <span
                          className={`block text-[11px] uppercase tracking-widest transition-colors ${
                            isSelected ? 'text-[#C8A25A]' : 'text-[#4C4942]'
                          }`}
                        >
                          {item.weekdayShort}
                        </span>
                        <span className="block text-sm font-medium mt-0.5 tabular-nums">
                          {item.dateShort}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#D6CEC0] pt-4">
                  <label className="flex flex-col gap-1.5 sm:max-w-xs w-full">
                    <span className="text-xs uppercase tracking-widest text-[#4C4942]">
                      Or Pick Any Exhibition Date
                    </span>
                    <input
                      type="date"
                      min="2026-03-14"
                      max="2026-04-12"
                      value={selectedDateIso}
                      onChange={(e) => {
                        setSelectedDateIso(e.target.value);
                        setFormError('');
                      }}
                      className="bg-[#F8F5EE] border border-[#D6CEC0] rounded-[2px] px-3.5 py-2 text-sm text-[#1D1E1C] tabular-nums transition-colors focus:border-[#182921] focus:outline-none"
                    />
                  </label>

                  <div className="text-sm">
                    {dateDetails.isValidRange && !dateDetails.isMonday ? (
                      <div className="sm:text-right animate-text-line">
                        <span className="text-xs uppercase tracking-widest text-[#182921] block">
                          Selected Day
                        </span>
                        <span className="font-medium text-[#1D1E1C]">
                          {dateDetails.weekdayFull}, {dateDetails.dateFull}
                        </span>
                      </div>
                    ) : (
                      <p className="text-xs text-[#9A3D24] font-medium">
                        {dateDetails.isMonday
                          ? 'Closed Mondays — please pick Tuesday through Sunday.'
                          : 'Select a date between March 14 and April 12, 2026.'}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </RevealBlock>

            {/* Step 2: Timed Entry Slot */}
            <RevealBlock delay={140}>
              <div className="bg-white border border-[#D6CEC0] rounded-[4px] p-6 sm:p-7 flex flex-col gap-5 transition-shadow duration-300 hover:shadow-md">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#182921]" aria-hidden="true" />
                  <h3 className="font-headline text-xl font-medium text-[#1D1E1C]">
                    02. Select Entry Time
                  </h3>
                </div>

                <div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                  role="radiogroup"
                  aria-label="Timed entry windows"
                >
                  {TIME_SLOTS.map((slot) => {
                    const active = selectedSlotId === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSelectedSlotId(slot.id)}
                        className={`p-4 rounded-[2px] border text-left motion-press cursor-pointer flex items-center justify-between gap-3 ${
                          active
                            ? 'bg-[#182921] text-[#F8F5EE] border-[#182921] shadow-sm'
                            : 'bg-[#F8F5EE] text-[#1D1E1C] border-[#D6CEC0] hover:border-[#182921]'
                        }`}
                      >
                        <div>
                          <span className="block text-sm font-medium tabular-nums">
                            {slot.time}
                          </span>
                          <span
                            className={`block text-xs mt-0.5 transition-colors ${
                              active ? 'text-[#C8A25A]' : 'text-[#4C4942]'
                            }`}
                          >
                            {slot.label}
                          </span>
                        </div>
                        <span
                          className={`text-[11px] uppercase tracking-wider tabular-nums shrink-0 ${
                            active ? 'text-[#F8F5EE]/80' : 'text-[#182921]'
                          }`}
                        >
                          {slot.spotsLeft} left
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </RevealBlock>

            {/* Step 3: Pass Tier & Quantity */}
            <RevealBlock delay={220}>
              <div className="bg-white border border-[#D6CEC0] rounded-[4px] p-6 sm:p-7 flex flex-col gap-5 transition-shadow duration-300 hover:shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <Ticket className="w-4 h-4 text-[#182921]" aria-hidden="true" />
                    <h3 className="font-headline text-xl font-medium text-[#1D1E1C]">
                      03. Pass Tier &amp; Guests
                    </h3>
                  </div>

                  <div className="inline-flex items-center gap-3 border border-[#D6CEC0] bg-[#F8F5EE] rounded-[2px] px-2.5 py-1">
                    <span className="text-xs uppercase tracking-widest text-[#4C4942] mr-1">
                      Guests
                    </span>
                    <button
                      type="button"
                      aria-label="Decrease guests"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      className="w-7 h-7 inline-flex items-center justify-center text-[#1D1E1C] hover:bg-[#EBE5DA] rounded-[2px] transition-transform active:scale-90 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-medium tabular-nums w-5 text-center">
                      {guests}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase guests"
                      onClick={() => setGuests((g) => Math.min(6, g + 1))}
                      className="w-7 h-7 inline-flex items-center justify-center text-[#1D1E1C] hover:bg-[#EBE5DA] rounded-[2px] transition-transform active:scale-90 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  {TICKET_TIERS.map((tier) => {
                    const active = selectedTierId === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTierId(tier.id)}
                        className={`w-full p-4 rounded-[2px] border text-left motion-press cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                          active
                            ? 'bg-[#182921]/5 border-[#182921]'
                            : 'bg-[#F8F5EE] border-[#D6CEC0] hover:border-[#1D1E1C]'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-medium text-[#1D1E1C]">
                            {tier.name}
                          </p>
                          <p className="text-xs text-[#4C4942] mt-0.5">
                            {tier.includes}
                          </p>
                        </div>
                        <span className="text-base font-medium text-[#1D1E1C] tabular-nums shrink-0">
                          {tier.priceFormatted}{' '}
                          <span className="text-xs font-normal text-[#4C4942]">/ guest</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Right 5 Columns: Summary & Instant Pass Checkout */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
            <RevealBlock delay={160} direction="scale">
              <form
                onSubmit={handleBookPass}
                className="bg-white border border-[#D6CEC0] rounded-[4px] p-6 sm:p-8 flex flex-col gap-5 shadow-sm transition-shadow duration-300 hover:shadow-md"
              >
                <div className="border-b border-[#D6CEC0] pb-4">
                  <span className="text-xs uppercase tracking-widest text-[#9A3D24]">
                    Booking Summary
                  </span>
                  <h3 className="font-headline text-2xl font-medium text-[#1D1E1C] mt-1">
                    Exhibition Entry Pass
                  </h3>
                </div>

                <dl className="divide-y divide-[#D6CEC0] text-sm">
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-xs uppercase tracking-widest text-[#4C4942]">Day</dt>
                    <dd className="text-[#1D1E1C] font-medium">
                      {dateDetails.weekdayFull || '—'}
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-xs uppercase tracking-widest text-[#4C4942]">Date</dt>
                    <dd className="text-[#1D1E1C] tabular-nums">
                      {dateDetails.dateFull || '—'}
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-xs uppercase tracking-widest text-[#4C4942]">Time</dt>
                    <dd className="text-[#1D1E1C] tabular-nums">{selectedSlot.time}</dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-xs uppercase tracking-widest text-[#4C4942]">Pass</dt>
                    <dd className="text-[#1D1E1C] text-right">
                      {selectedTier.name} × {guests}
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-xs uppercase tracking-widest text-[#1D1E1C] font-medium">
                      Total
                    </dt>
                    <dd className="font-headline text-2xl font-medium text-[#1D1E1C] tabular-nums">
                      ₹{totalAmount.toLocaleString('en-IN')}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col gap-4 pt-1">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs uppercase tracking-widest text-[#1D1E1C]">
                      Full Name
                    </span>
                    <input
                      type="text"
                      required
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      placeholder="Siddharth Nair"
                      className="w-full bg-[#F8F5EE] border border-[#D6CEC0] rounded-[2px] px-3.5 py-2.5 text-sm text-[#1D1E1C] placeholder:text-[#4C4942]/60 transition-colors focus:border-[#182921] focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs uppercase tracking-widest text-[#1D1E1C]">
                      Email for E-Pass
                    </span>
                    <input
                      type="email"
                      required
                      value={visitorEmail}
                      onChange={(e) => setVisitorEmail(e.target.value)}
                      placeholder="you@domain.in"
                      className="w-full bg-[#F8F5EE] border border-[#D6CEC0] rounded-[2px] px-3.5 py-2.5 text-sm text-[#1D1E1C] placeholder:text-[#4C4942]/60 transition-colors focus:border-[#182921] focus:outline-none"
                    />
                  </label>
                </div>

                {formError && (
                  <p role="alert" className="text-xs text-[#9A3D24] font-medium animate-text-line">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center bg-[#182921] text-[#F8F5EE] px-6 py-3.5 rounded-[2px] text-xs font-medium uppercase tracking-widest hover:bg-[#9A3D24] motion-press btn-sheen cursor-pointer"
                >
                  Buy &amp; Confirm Ticket
                </button>

                <p className="text-xs text-[#4C4942] text-center">
                  Pay at gallery desk or receive instant digital pass confirmation.
                </p>
              </form>
            </RevealBlock>

            {/* Confirmed Digital Pass Card */}
            {confirmedPass && (
              <div
                aria-live="polite"
                className="animate-fade-up bg-[#121513] text-[#F8F5EE] border border-[#C8A25A] rounded-[4px] p-6 flex flex-col gap-4 shadow-xl"
              >
                <div className="flex items-start justify-between gap-3 border-b border-white/15 pb-3.5">
                  <div className="flex items-center gap-2 text-[#C8A25A]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-xs uppercase tracking-widest">
                      Confirmed Gallery Pass
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#F8F5EE]/80 tabular-nums">
                    {confirmedPass.reference}
                  </span>
                </div>

                <div>
                  <p className="font-artwork italic text-xl text-[#F8F5EE]">
                    {confirmedPass.visitorName}
                  </p>
                  <p className="text-xs text-[#C8A25A] mt-0.5">
                    {confirmedPass.tierName} · {confirmedPass.guests}{' '}
                    {confirmedPass.guests === 1 ? 'Guest' : 'Guests'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs border-y border-white/15 py-3">
                  <div>
                    <span className="uppercase tracking-widest text-white/60 block">
                      Day &amp; Date
                    </span>
                    <span className="text-[#F8F5EE] mt-0.5 block">
                      {confirmedPass.dayLabel}, {confirmedPass.dateFormatted}
                    </span>
                  </div>
                  <div>
                    <span className="uppercase tracking-widest text-white/60 block">
                      Entry Window
                    </span>
                    <span className="text-[#F8F5EE] mt-0.5 block tabular-nums">
                      {confirmedPass.timeSlot}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-white/75 tabular-nums">
                    Total: ₹{confirmedPass.totalAmount.toLocaleString('en-IN')}
                  </span>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#C8A25A] hover:text-white motion-press cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Print Pass</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
