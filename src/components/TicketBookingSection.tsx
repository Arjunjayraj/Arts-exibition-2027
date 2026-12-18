import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Minus, Plus, Printer, Ticket } from 'lucide-react';
import {
  BookedTicketPass,
  TICKET_TIERS,
  TIME_SLOTS,
  TicketTier,
} from '../data/exhibitionData';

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
    const dayOfWeek = d.getDay(); // 0 = Sun, 1 = Mon
    if (dayOfWeek === 1) continue; // Closed Mondays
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
      className="bg-[#EDE9E0] border-y border-[#D9C2BA] py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 border-b border-[#D9C2BA] pb-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-widest text-[#8F4C33]">
              Exhibition Passes · Timed Entry
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-medium text-[#252525]">
              Reserve Your Gallery Visit
            </h2>
            <p className="text-base sm:text-[17px] text-[#53433E] mt-1">
              Select your preferred day, calendar date, and timed entry window to experience the collection in quiet comfort.
            </p>
          </div>
          <div className="text-xs text-[#53433E] flex flex-col sm:items-end gap-1">
            <span>Open Tuesday – Sunday · 10:30 AM – 6:30 PM</span>
            <span>Closed Mondays · The Courtyard Gallery, Kala Ghoda</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 Columns: Day, Date, Time & Pass Selection */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Step 1: Day & Date Selection */}
            <div className="bg-[#FFFBFB] border border-[#D9C2BA] rounded-[4px] p-6 sm:p-7 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-[#8F4C33]" aria-hidden="true" />
                  <h3 className="font-headline text-xl font-medium text-[#252525]">
                    01. Choose Day &amp; Date
                  </h3>
                </div>
                <span className="text-xs text-[#53433E]">
                  March 14 – April 12, 2026
                </span>
              </div>

              {/* Quick Day + Date Grid */}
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
                      className={`p-3 rounded-[2px] border text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#252525] text-[#F7F4ED] border-[#252525]'
                          : 'bg-[#F7F4ED] text-[#252525] border-[#D9C2BA] hover:border-[#8F4C33]'
                      }`}
                    >
                      <span
                        className={`block text-[11px] uppercase tracking-widest ${
                          isSelected ? 'text-[#C5A46D]' : 'text-[#53433E]'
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

              {/* Calendar Date Picker */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#D9C2BA] pt-4">
                <label className="flex flex-col gap-1.5 sm:max-w-xs w-full">
                  <span className="text-xs uppercase tracking-widest text-[#53433E]">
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
                    className="bg-[#F7F4ED] border border-[#D9C2BA] rounded-[2px] px-3.5 py-2 text-sm text-[#252525] tabular-nums focus:border-[#8F4C33] focus:outline-none"
                  />
                </label>

                <div className="text-sm">
                  {dateDetails.isValidRange && !dateDetails.isMonday ? (
                    <div className="sm:text-right">
                      <span className="text-xs uppercase tracking-widest text-[#444939] block">
                        Selected Day
                      </span>
                      <span className="font-medium text-[#252525]">
                        {dateDetails.weekdayFull}, {dateDetails.dateFull}
                      </span>
                    </div>
                  ) : (
                    <p className="text-xs text-[#8F4C33] font-medium">
                      {dateDetails.isMonday
                        ? 'Closed Mondays — please pick Tuesday through Sunday.'
                        : 'Select a date between March 14 and April 12, 2026.'}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Step 2: Timed Entry Slot */}
            <div className="bg-[#FFFBFB] border border-[#D9C2BA] rounded-[4px] p-6 sm:p-7 flex flex-col gap-5">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#8F4C33]" aria-hidden="true" />
                <h3 className="font-headline text-xl font-medium text-[#252525]">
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
                      className={`p-4 rounded-[2px] border text-left transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        active
                          ? 'bg-[#252525] text-[#F7F4ED] border-[#252525]'
                          : 'bg-[#F7F4ED] text-[#252525] border-[#D9C2BA] hover:border-[#8F4C33]'
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-medium tabular-nums">
                          {slot.time}
                        </span>
                        <span
                          className={`block text-xs mt-0.5 ${
                            active ? 'text-[#C5A46D]' : 'text-[#53433E]'
                          }`}
                        >
                          {slot.label}
                        </span>
                      </div>
                      <span
                        className={`text-[11px] uppercase tracking-wider tabular-nums shrink-0 ${
                          active ? 'text-[#F7F4ED]/80' : 'text-[#444939]'
                        }`}
                      >
                        {slot.spotsLeft} left
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Pass Tier & Quantity */}
            <div className="bg-[#FFFBFB] border border-[#D9C2BA] rounded-[4px] p-6 sm:p-7 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Ticket className="w-4 h-4 text-[#8F4C33]" aria-hidden="true" />
                  <h3 className="font-headline text-xl font-medium text-[#252525]">
                    03. Pass Tier &amp; Guests
                  </h3>
                </div>

                {/* Guest Stepper */}
                <div className="inline-flex items-center gap-3 border border-[#D9C2BA] bg-[#F7F4ED] rounded-[2px] px-2.5 py-1">
                  <span className="text-xs uppercase tracking-widest text-[#53433E] mr-1">
                    Guests
                  </span>
                  <button
                    type="button"
                    aria-label="Decrease guests"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="w-7 h-7 inline-flex items-center justify-center text-[#252525] hover:bg-[#EDE9E0] rounded-[2px] cursor-pointer"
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
                    className="w-7 h-7 inline-flex items-center justify-center text-[#252525] hover:bg-[#EDE9E0] rounded-[2px] cursor-pointer"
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
                      className={`w-full p-4 rounded-[2px] border text-left transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                        active
                          ? 'bg-[#F3F0EF] border-[#8F4C33]'
                          : 'bg-[#F7F4ED] border-[#D9C2BA] hover:border-[#252525]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-medium text-[#252525]">
                          {tier.name}
                        </p>
                        <p className="text-xs text-[#53433E] mt-0.5">
                          {tier.includes}
                        </p>
                      </div>
                      <span className="text-base font-medium text-[#252525] tabular-nums shrink-0">
                        {tier.priceFormatted}{' '}
                        <span className="text-xs font-normal text-[#53433E]">/ guest</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Summary & Instant Pass Checkout */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
            <form
              onSubmit={handleBookPass}
              className="bg-[#FFFBFB] border border-[#D9C2BA] rounded-[4px] p-6 sm:p-8 flex flex-col gap-5"
            >
              <div className="border-b border-[#D9C2BA] pb-4">
                <span className="text-xs uppercase tracking-widest text-[#755A2A]">
                  Booking Summary
                </span>
                <h3 className="font-headline text-2xl font-medium text-[#252525] mt-1">
                  Exhibition Entry Pass
                </h3>
              </div>

              <dl className="divide-y divide-[#D9C2BA] text-sm">
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-xs uppercase tracking-widest text-[#53433E]">Day</dt>
                  <dd className="text-[#252525] font-medium">
                    {dateDetails.weekdayFull || '—'}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-xs uppercase tracking-widest text-[#53433E]">Date</dt>
                  <dd className="text-[#252525] tabular-nums">
                    {dateDetails.dateFull || '—'}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-xs uppercase tracking-widest text-[#53433E]">Time</dt>
                  <dd className="text-[#252525] tabular-nums">{selectedSlot.time}</dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-xs uppercase tracking-widest text-[#53433E]">Pass</dt>
                  <dd className="text-[#252525] text-right">
                    {selectedTier.name} × {guests}
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-xs uppercase tracking-widest text-[#252525] font-medium">
                    Total
                  </dt>
                  <dd className="font-headline text-2xl font-medium text-[#252525] tabular-nums">
                    ₹{totalAmount.toLocaleString('en-IN')}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col gap-4 pt-1">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs uppercase tracking-widest text-[#252525]">
                    Full Name
                  </span>
                  <input
                    type="text"
                    required
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="Siddharth Nair"
                    className="w-full bg-[#F7F4ED] border border-[#D9C2BA] rounded-[2px] px-3.5 py-2.5 text-sm text-[#252525] placeholder:text-[#53433E]/60 focus:border-[#8F4C33] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs uppercase tracking-widest text-[#252525]">
                    Email for E-Pass
                  </span>
                  <input
                    type="email"
                    required
                    value={visitorEmail}
                    onChange={(e) => setVisitorEmail(e.target.value)}
                    placeholder="you@domain.in"
                    className="w-full bg-[#F7F4ED] border border-[#D9C2BA] rounded-[2px] px-3.5 py-2.5 text-sm text-[#252525] placeholder:text-[#53433E]/60 focus:border-[#8F4C33] focus:outline-none"
                  />
                </label>
              </div>

              {formError && (
                <p role="alert" className="text-xs text-[#8F4C33] font-medium">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center bg-[#8F4C33] text-white px-6 py-3.5 rounded-[2px] text-xs font-medium uppercase tracking-widest hover:bg-[#252525] transition-colors cursor-pointer"
              >
                Buy &amp; Confirm Ticket
              </button>

              <p className="text-xs text-[#53433E] text-center">
                Pay at gallery desk or receive instant digital pass confirmation.
              </p>
            </form>

            {/* Confirmed Digital Pass Card */}
            {confirmedPass && (
              <div
                aria-live="polite"
                className="bg-[#252525] text-[#F7F4ED] border border-[#C5A46D] rounded-[4px] p-6 flex flex-col gap-4"
              >
                <div className="flex items-start justify-between gap-3 border-b border-white/15 pb-3.5">
                  <div className="flex items-center gap-2 text-[#C5A46D]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-xs uppercase tracking-widest">
                      Confirmed Gallery Pass
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#F7F4ED]/80 tabular-nums">
                    {confirmedPass.reference}
                  </span>
                </div>

                <div>
                  <p className="font-artwork italic text-xl text-[#F7F4ED]">
                    {confirmedPass.visitorName}
                  </p>
                  <p className="text-xs text-[#A4A995] mt-0.5">
                    {confirmedPass.tierName} · {confirmedPass.guests}{' '}
                    {confirmedPass.guests === 1 ? 'Guest' : 'Guests'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs border-y border-white/15 py-3">
                  <div>
                    <span className="uppercase tracking-widest text-[#A4A995] block">
                      Day &amp; Date
                    </span>
                    <span className="text-[#F7F4ED] mt-0.5 block">
                      {confirmedPass.dayLabel}, {confirmedPass.dateFormatted}
                    </span>
                  </div>
                  <div>
                    <span className="uppercase tracking-widest text-[#A4A995] block">
                      Entry Window
                    </span>
                    <span className="text-[#F7F4ED] mt-0.5 block tabular-nums">
                      {confirmedPass.timeSlot}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-[#A4A995] tabular-nums">
                    Total: ₹{confirmedPass.totalAmount.toLocaleString('en-IN')}
                  </span>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#C5A46D] hover:text-white transition-colors cursor-pointer"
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
