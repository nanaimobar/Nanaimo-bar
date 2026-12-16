import { useMemo, useState, type FormEvent } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Search,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  getUpcomingDates,
  NANAIMO_NEIGHBORHOODS,
  PROPERTY_SIZES,
  SERVICES,
  TIME_WINDOWS,
  type BookingRecord,
  type BookingStatus,
  type PropertySize,
  type ServiceId,
} from '../data/landscapingData';

interface BookingSectionProps {
  bookings: BookingRecord[];
  selectedServices: ServiceId[];
  onToggleService: (serviceId: ServiceId) => void;
  onCreateBooking: (booking: BookingRecord) => void;
  onUpdateBookingStatus: (id: string, status: BookingStatus) => void;
  onDeleteBooking: (id: string) => void;
}

const STATUS_FILTERS: ('All' | BookingStatus)[] = [
  'All',
  'Pending',
  'Confirmed',
  'Completed',
  'Cancelled',
];

function StatusBadgeText({ status }: { status: BookingStatus }) {
  if (status === 'Confirmed') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A3E24]">
        <CheckCircle2 className="h-3.5 w-3.5 text-[#498E41]" />
        <span>Confirmed</span>
      </span>
    );
  }
  if (status === 'Completed') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#432818]">
        <Check className="h-3.5 w-3.5 text-[#1A3E24]" />
        <span>Completed</span>
      </span>
    );
  }
  if (status === 'Cancelled') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700">
        <XCircle className="h-3.5 w-3.5 text-red-600" />
        <span>Cancelled</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A6500]">
      <Clock className="h-3.5 w-3.5 text-[#8A6500]" />
      <span>Pending Review</span>
    </span>
  );
}

export function BookingSection({
  bookings,
  selectedServices,
  onToggleService,
  onCreateBooking,
  onUpdateBookingStatus,
  onDeleteBooking,
}: BookingSectionProps) {
  const [activeTab, setActiveTab] = useState<'book' | 'schedule'>('book');
  const upcomingDates = useMemo(() => getUpcomingDates(12), []);

  // Form state
  const [selectedDate, setSelectedDate] = useState<string>(upcomingDates[0]?.iso ?? '');
  const [selectedWindow, setSelectedWindow] = useState<string>(
    `${TIME_WINDOWS[0].label} (${TIME_WINDOWS[0].hours})`
  );
  const [propertySize, setPropertySize] = useState<PropertySize>(PROPERTY_SIZES[1]);
  const [neighborhood, setNeighborhood] = useState<string>(NANAIMO_NEIGHBORHOODS[0]);
  const [address, setAddress] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  // Schedule Manager filter state
  const [statusFilter, setStatusFilter] = useState<'All' | BookingStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const isSlotReserved = (dateIso: string, windowFullLabel: string) => {
    return bookings.some(
      (b) =>
        b.status !== 'Cancelled' &&
        b.preferredDate === dateIso &&
        b.timeWindow === windowFullLabel
    );
  };

  const countReservedOnDate = (dateIso: string) => {
    return TIME_WINDOWS.filter((w) =>
      isSlotReserved(dateIso, `${w.label} (${w.hours})`)
    ).length;
  };

  const handleSelectDate = (dateIso: string) => {
    setSelectedDate(dateIso);
    const firstOpen = TIME_WINDOWS.find(
      (w) => !isSlotReserved(dateIso, `${w.label} (${w.hours})`)
    );
    if (firstOpen) {
      setSelectedWindow(`${firstOpen.label} (${firstOpen.hours})`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (selectedServices.length === 0) {
      setErrorMessage('Please select at least one landscaping service.');
      return;
    }
    if (!selectedDate) {
      setErrorMessage('Please choose a preferred estimate date.');
      return;
    }
    if (isSlotReserved(selectedDate, selectedWindow)) {
      setErrorMessage('That time window is already reserved. Please pick an open window.');
      return;
    }
    if (!customerName.trim() || customerName.trim().length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setErrorMessage('Please enter a valid email address so we can send your estimate.');
      return;
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      setErrorMessage('Please enter a valid phone number.');
      return;
    }
    if (!address.trim()) {
      setErrorMessage('Please enter your street address for the on-site walkthrough.');
      return;
    }

    const randomDigits = Math.floor(200 + Math.random() * 799);
    const newBooking: BookingRecord = {
      id: `bk-${Date.now()}`,
      referenceCode: `NBL-2026-${randomDigits}`,
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      neighborhood,
      propertySize,
      services: [...selectedServices],
      preferredDate: selectedDate,
      timeWindow: selectedWindow,
      notes: notes.trim(),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    onCreateBooking(newBooking);
    setConfirmedBooking(newBooking);
    setCustomerName('');
    setEmail('');
    setPhone('');
    setAddress('');
    setNotes('');
  };

  const serviceNameMap = useMemo(() => {
    const map = new Map<ServiceId, string>();
    SERVICES.forEach((s) => map.set(s.id, s.shortLabel));
    return map;
  }, []);

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        b.customerName.toLowerCase().includes(q) ||
        b.neighborhood.toLowerCase().includes(q) ||
        b.referenceCode.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [bookings, statusFilter, searchQuery]);

  const activeBookingsCount = bookings.filter((b) => b.status !== 'Cancelled').length;

  return (
    <section id="booking" className="border-b border-[#1A3E24]/10 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#432818]/75">
              Free On-Site Estimate Quotes
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#1A3E24] sm:text-4xl text-balance">
              Book an estimate quote for your yard.
            </h2>
            <p className="text-sm leading-relaxed text-[#432818]/80 sm:text-base">
              Select the work you want quoted, choose an open arrival window across Nanaimo and Mid-Island, and receive a written 3-layer estimate quote within 48 hours.
            </p>
          </div>

          {/* Section-level view toggle (kept out of top header per contract) */}
          <div className="flex items-center gap-1 rounded-lg border border-[#432818]/12 bg-[#FAFBF9] p-1 w-fit shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('book')}
              className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'book'
                  ? 'bg-[#1A3E24] text-white'
                  : 'text-[#432818]/80 hover:text-[#1A3E24]'
              }`}
            >
              Book Estimate Quote
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('schedule')}
              className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                activeTab === 'schedule'
                  ? 'bg-[#1A3E24] text-white'
                  : 'text-[#432818]/80 hover:text-[#1A3E24]'
              }`}
            >
              Quote Schedule ({activeBookingsCount})
            </button>
          </div>
        </div>

        {activeTab === 'book' ? (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left 8 Columns: Booking Form */}
            <div className="lg:col-span-8">
              {confirmedBooking ? (
                <div className="rounded-xl border border-[#1A3E24]/25 bg-[#FAFBF9] p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#1A3E24] text-[#F5CE3E]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div className="space-y-2">
                      <p className="font-mono text-xs font-medium text-[#432818]/75 tabular-nums">
                        Estimate Reference · {confirmedBooking.referenceCode}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-[#1A3E24]">
                        Your estimate quote visit is booked.
                      </h3>
                      <p className="text-sm leading-relaxed text-[#432818]/85">
                        Thank you, {confirmedBooking.customerName}. We have scheduled your on-site estimate walkthrough for{' '}
                        <span className="font-semibold text-[#1A3E24] font-mono tabular-nums">
                          {confirmedBooking.preferredDate}
                        </span>{' '}
                        during{' '}
                        <span className="font-semibold text-[#1A3E24]">
                          {confirmedBooking.timeWindow}
                        </span>{' '}
                        at {confirmedBooking.address} ({confirmedBooking.neighborhood}).
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#432818]/12 pt-5 sm:grid-cols-3 text-xs">
                    <div>
                      <p className="font-medium text-[#432818]/70">Selected Trades</p>
                      <p className="mt-1 font-semibold text-[#1A3E24]">
                        {confirmedBooking.services
                          .map((id) => serviceNameMap.get(id) ?? id)
                          .join(', ')}
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-[#432818]/70">Lot Size</p>
                      <p className="mt-1 font-semibold text-[#1A3E24]">
                        {confirmedBooking.propertySize}
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-[#432818]/70">Confirmation Email</p>
                      <p className="mt-1 font-semibold text-[#1A3E24]">
                        {confirmedBooking.email}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedBooking(null);
                        setActiveTab('schedule');
                      }}
                      className="rounded-lg bg-[#1A3E24] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#132E1B] cursor-pointer"
                    >
                      View Quote Schedule
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmedBooking(null)}
                      className="rounded-lg border border-[#432818]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#432818] hover:border-[#1A3E24]/40 cursor-pointer"
                    >
                      Book Another Estimate Quote
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-8 rounded-xl border border-[#432818]/14 bg-[#FAFBF9] p-6 sm:p-8"
                >
                  {errorMessage && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-xs font-semibold text-red-800"
                    >
                      {errorMessage}
                    </div>
                  )}

                  {/* Step 1: Select Services */}
                  <div>
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-display text-lg font-bold text-[#1A3E24]">
                        01. Choose Work to Quote
                      </h3>
                      <span className="text-xs text-[#432818]/70">Select one or more</span>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {SERVICES.map((service) => {
                        const checked = selectedServices.includes(service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => onToggleService(service.id)}
                            aria-pressed={checked}
                            className={`flex items-start justify-between gap-3 rounded-lg border p-3.5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A3E24] ${
                              checked
                                ? 'border-[#1A3E24] bg-white'
                                : 'border-[#432818]/15 bg-white/60 hover:border-[#1A3E24]/40 hover:bg-white'
                            }`}
                          >
                            <div>
                              <p className="text-sm font-semibold text-[#1A3E24]">
                                {service.shortLabel}
                              </p>
                              <p className="mt-0.5 text-xs text-[#432818]/70">
                                {service.typicalTimeline}
                              </p>
                            </div>
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                                checked
                                  ? 'border-[#1A3E24] bg-[#1A3E24] text-[#F5CE3E]'
                                  : 'border-[#432818]/30 bg-white'
                              }`}
                            >
                              {checked && <Check className="h-3.5 w-3.5" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Date & Time Window */}
                  <div className="border-t border-[#432818]/10 pt-7">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-display text-lg font-bold text-[#1A3E24]">
                        02. Select Estimate Date &amp; Arrival Window
                      </h3>
                      <span className="text-xs text-[#432818]/70">Mon – Sat slots</span>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6">
                      {upcomingDates.map((d) => {
                        const isSelected = selectedDate === d.iso;
                        const reservedCount = countReservedOnDate(d.iso);
                        const allFull = reservedCount >= TIME_WINDOWS.length;
                        return (
                          <button
                            key={d.iso}
                            type="button"
                            disabled={allFull}
                            onClick={() => handleSelectDate(d.iso)}
                            className={`flex flex-col items-center rounded-lg border px-2 py-2.5 text-center transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 ${
                              isSelected
                                ? 'border-[#1A3E24] bg-[#1A3E24] text-white'
                                : 'border-[#432818]/15 bg-white text-[#1A261D] hover:border-[#1A3E24]/40'
                            }`}
                          >
                            <span
                              className={`text-[11px] font-medium ${
                                isSelected ? 'text-[#F5CE3E]' : 'text-[#432818]/70'
                              }`}
                            >
                              {d.dayName}
                            </span>
                            <span className="mt-0.5 font-mono text-base font-bold tabular-nums">
                              {d.dateLabel}
                            </span>
                            <span
                              className={`text-[11px] ${
                                isSelected ? 'text-white/85' : 'text-[#432818]/65'
                              }`}
                            >
                              {allFull ? 'Full' : d.monthLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {TIME_WINDOWS.map((win) => {
                        const fullLabel = `${win.label} (${win.hours})`;
                        const reserved = isSlotReserved(selectedDate, fullLabel);
                        const active = selectedWindow === fullLabel && !reserved;
                        return (
                          <button
                            key={win.id}
                            type="button"
                            disabled={reserved}
                            onClick={() => setSelectedWindow(fullLabel)}
                            className={`flex flex-col items-start rounded-lg border p-3.5 text-left transition-colors cursor-pointer disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:opacity-55 ${
                              active
                                ? 'border-[#1A3E24] bg-white ring-1 ring-[#1A3E24]'
                                : 'border-[#432818]/15 bg-white hover:border-[#1A3E24]/40'
                            }`}
                          >
                            <div className="flex w-full items-center justify-between gap-2">
                              <span className="text-xs font-bold text-[#1A3E24]">{win.label}</span>
                              <span className="text-[11px] font-medium text-[#432818]/70">
                                {reserved ? 'Reserved' : 'Open'}
                              </span>
                            </div>
                            <span className="mt-1 font-mono text-xs text-[#432818]/80 tabular-nums">
                              {win.hours}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 3: Property & Contact Details */}
                  <div className="border-t border-[#432818]/10 pt-7">
                    <h3 className="font-display text-lg font-bold text-[#1A3E24]">
                      03. Property &amp; Contact Information
                    </h3>

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="bk-name"
                          className="block text-xs font-semibold text-[#1A3E24]"
                        >
                          Full Name
                        </label>
                        <input
                          id="bk-name"
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Jordan Reid"
                          className="mt-1.5 w-full rounded-lg border border-[#432818]/20 bg-white px-3.5 py-2.5 text-sm text-[#1A261D] focus:border-[#1A3E24] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="bk-phone"
                          className="block text-xs font-semibold text-[#1A3E24]"
                        >
                          Phone Number
                        </label>
                        <input
                          id="bk-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="250-555-0184"
                          className="mt-1.5 w-full rounded-lg border border-[#432818]/20 bg-white px-3.5 py-2.5 text-sm text-[#1A261D] focus:border-[#1A3E24] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="bk-email"
                          className="block text-xs font-semibold text-[#1A3E24]"
                        >
                          Email Address
                        </label>
                        <input
                          id="bk-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.ca"
                          className="mt-1.5 w-full rounded-lg border border-[#432818]/20 bg-white px-3.5 py-2.5 text-sm text-[#1A261D] focus:border-[#1A3E24] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="bk-neighborhood"
                          className="block text-xs font-semibold text-[#1A3E24]"
                        >
                          Area / Neighborhood
                        </label>
                        <select
                          id="bk-neighborhood"
                          value={neighborhood}
                          onChange={(e) => setNeighborhood(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-[#432818]/20 bg-white px-3.5 py-2.5 text-sm text-[#1A261D] focus:border-[#1A3E24] focus:outline-none"
                        >
                          {NANAIMO_NEIGHBORHOODS.map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="bk-address"
                          className="block text-xs font-semibold text-[#1A3E24]"
                        >
                          Street Address
                        </label>
                        <input
                          id="bk-address"
                          type="text"
                          required
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="1420 Bayview Ave"
                          className="mt-1.5 w-full rounded-lg border border-[#432818]/20 bg-white px-3.5 py-2.5 text-sm text-[#1A261D] focus:border-[#1A3E24] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="bk-size"
                          className="block text-xs font-semibold text-[#1A3E24]"
                        >
                          Approximate Lot Size
                        </label>
                        <select
                          id="bk-size"
                          value={propertySize}
                          onChange={(e) => setPropertySize(e.target.value as PropertySize)}
                          className="mt-1.5 w-full rounded-lg border border-[#432818]/20 bg-white px-3.5 py-2.5 text-sm text-[#1A261D] focus:border-[#1A3E24] focus:outline-none"
                        >
                          {PROPERTY_SIZES.map((sz) => (
                            <option key={sz} value={sz}>
                              {sz}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mt-4">
                      <label
                        htmlFor="bk-notes"
                        className="block text-xs font-semibold text-[#1A3E24]"
                      >
                        Project Details &amp; Access Notes (Optional)
                      </label>
                      <textarea
                        id="bk-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share rough linear feet for fencing, gravel area dimensions, gate width, or sloped areas..."
                        className="mt-1.5 w-full rounded-lg border border-[#432818]/20 bg-white px-3.5 py-2.5 text-sm text-[#1A261D] focus:border-[#1A3E24] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#432818]/10 pt-5">
                    <p className="text-xs text-[#432818]/75">
                      Free on-site walkthroughs · Written quotes delivered within 48 hours.
                    </p>
                    <button
                      type="submit"
                      className="rounded-lg bg-[#1A3E24] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#132E1B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A3E24]"
                    >
                      Book Estimate Quote
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right 4 Columns: Live Summary Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-xl border border-[#432818]/14 bg-[#FAFBF9] p-6">
                <div className="flex h-2 w-full overflow-hidden rounded-sm mb-5" aria-hidden="true">
                  <div className="w-1/3 bg-[#1A3E24]" />
                  <div className="w-1/3 bg-[#F5CE3E]" />
                  <div className="w-1/3 bg-[#432818]" />
                </div>

                <h3 className="font-display text-lg font-bold text-[#1A3E24]">
                  Estimate Quote Summary
                </h3>

                <dl className="mt-5 space-y-4 border-t border-[#432818]/10 pt-4 text-sm">
                  <div>
                    <dt className="text-xs font-medium text-[#432818]/70">Trades to Quote</dt>
                    <dd className="mt-1 font-semibold text-[#1A3E24]">
                      {selectedServices.length > 0
                        ? selectedServices
                            .map((id) => serviceNameMap.get(id) ?? id)
                            .join(' · ')
                        : 'No trade selected yet'}
                    </dd>
                  </div>

                  <div className="flex items-start gap-2.5 border-t border-[#432818]/10 pt-3">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#1A3E24]" />
                    <div>
                      <dt className="text-xs font-medium text-[#432818]/70">Estimate Walkthrough Slot</dt>
                      <dd className="mt-0.5 font-mono text-xs font-semibold text-[#1A3E24] tabular-nums">
                        {selectedDate || 'Pick a date'}
                      </dd>
                      <dd className="text-xs text-[#432818]/85">{selectedWindow}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 border-t border-[#432818]/10 pt-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1A3E24]" />
                    <div>
                      <dt className="text-xs font-medium text-[#432818]/70">Service Zone</dt>
                      <dd className="mt-0.5 text-xs font-semibold text-[#1A3E24]">
                        {neighborhood}, BC
                      </dd>
                      <dd className="text-xs text-[#432818]/80">{propertySize}</dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 border-t border-[#432818]/12 pt-5 space-y-2 text-xs leading-relaxed text-[#432818]/80">
                  <p className="font-semibold text-[#1A3E24]">What happens at your estimate:</p>
                  <p>1. We measure grading, linear fence runs, or stone square footage.</p>
                  <p>2. We bring rock, gravel, cedar, and mulch samples to match your home.</p>
                  <p>3. You receive an itemized written quote with start-date options.</p>
                </div>
              </div>
            </aside>
          </div>
        ) : (
          /* Manage Bookings View */
          <div className="mt-10 rounded-xl border border-[#432818]/14 bg-[#FAFBF9] p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-4 border-b border-[#432818]/12 pb-5 md:flex-row md:items-center">
              {/* Status Filter Tabs */}
              <div className="flex flex-wrap items-center gap-1 rounded-lg bg-white p-1 border border-[#432818]/12 w-fit">
                {STATUS_FILTERS.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      statusFilter === st
                        ? 'bg-[#1A3E24] text-white'
                        : 'text-[#432818]/80 hover:text-[#1A3E24]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#432818]/55" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, area, or ref ID..."
                  aria-label="Search bookings"
                  className="w-full rounded-lg border border-[#432818]/20 bg-white py-2 pr-3.5 pl-9 text-xs text-[#1A261D] focus:border-[#1A3E24] focus:outline-none"
                />
              </div>
            </div>

            {filteredBookings.length === 0 ? (
              <div className="py-12 text-center">
                <p className="font-display text-base font-semibold text-[#1A3E24]">
                  No bookings match this filter.
                </p>
                <p className="mt-1 text-xs text-[#432818]/75">
                  Switch status filters or submit a new booking request.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {filteredBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-[#432818]/12 bg-white p-5 lg:flex-row lg:items-center"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs font-medium text-[#432818]/75 tabular-nums">
                          {booking.referenceCode}
                        </span>
                        <span aria-hidden="true" className="text-[#432818]/30">
                          ·
                        </span>
                        <StatusBadgeText status={booking.status} />
                        <span aria-hidden="true" className="text-[#432818]/30">
                          ·
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#1A3E24] tabular-nums">
                          {booking.preferredDate}
                        </span>
                        <span className="text-xs text-[#432818]/80">{booking.timeWindow}</span>
                      </div>

                      <div className="flex flex-wrap items-baseline gap-2">
                        <h4 className="font-display text-base font-bold text-[#1A3E24]">
                          {booking.customerName}
                        </h4>
                        <span className="text-xs text-[#432818]/75">
                          {booking.address}, {booking.neighborhood} · {booking.phone}
                        </span>
                      </div>

                      <p className="text-xs font-medium text-[#1A3E24]">
                        Services:{' '}
                        <span className="font-normal text-[#432818]/85">
                          {booking.services.map((s) => serviceNameMap.get(s) ?? s).join(', ')}
                        </span>
                      </p>

                      {booking.notes && (
                        <p className="text-xs text-[#432818]/75">{booking.notes}</p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {booking.status === 'Pending' && (
                        <button
                          type="button"
                          onClick={() => onUpdateBookingStatus(booking.id, 'Confirmed')}
                          className="rounded-lg bg-[#1A3E24] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#132E1B] whitespace-nowrap cursor-pointer"
                        >
                          Confirm
                        </button>
                      )}
                      {booking.status === 'Confirmed' && (
                        <button
                          type="button"
                          onClick={() => onUpdateBookingStatus(booking.id, 'Completed')}
                          className="rounded-lg border border-[#1A3E24] px-3.5 py-2 text-xs font-semibold text-[#1A3E24] hover:bg-[#1A3E24]/5 whitespace-nowrap cursor-pointer"
                        >
                          Mark Completed
                        </button>
                      )}
                      {booking.status !== 'Cancelled' && booking.status !== 'Completed' && (
                        <button
                          type="button"
                          onClick={() => onUpdateBookingStatus(booking.id, 'Cancelled')}
                          className="rounded-lg border border-[#432818]/20 px-3.5 py-2 text-xs font-semibold text-[#432818] hover:bg-[#FAFBF9] whitespace-nowrap cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onDeleteBooking(booking.id)}
                        aria-label={`Remove booking ${booking.referenceCode}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#432818]/15 text-[#432818]/70 hover:border-red-300 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
