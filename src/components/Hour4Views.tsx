import { useRef, useState } from 'react';
import {
  BedDouble,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  FileText,
  Printer,
  Sparkles,
  Upload,
  Users,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  BOOK_PDF_REFS,
  BOOK_TASKS,
  HOUR_META,
  MODEL_SENTENCES,
  ROOM_TYPES,
  RUBRIC_CRITERIA,
} from '../data/content';
import type { BookingRecord, ProgressData, RoomType } from '../types/academy';
import { ImageWithFallback } from './ImageWithFallback';
import { CheckpointCard } from './shared/CheckpointCard';

interface BookingViewProps {
  existingBooking?: BookingRecord;
  defaultGuestName: string;
  onConfirmBooking: (record: BookingRecord) => void;
  onGoToWriting: () => void;
}

export function BookingView({
  existingBooking,
  defaultGuestName,
  onConfirmBooking,
  onGoToWriting,
}: BookingViewProps) {
  const [guestName, setGuestName] = useState(existingBooking?.guestName || defaultGuestName || '');
  const [email, setEmail] = useState(existingBooking?.email || '');
  const [checkIn, setCheckIn] = useState(
    existingBooking?.checkIn || new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10)
  );
  const [nights, setNights] = useState(existingBooking?.nights || 2);
  const [guests, setGuests] = useState(existingBooking?.guests || 2);
  const [roomId, setRoomId] = useState<RoomType['id']>(existingBooking?.roomId || 'double');
  const [breakfast, setBreakfast] = useState(existingBooking?.breakfast ?? true);
  const [shuttle, setShuttle] = useState(existingBooking?.shuttle ?? false);
  const [specialRequest, setSpecialRequest] = useState(existingBooking?.specialRequest || '');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<BookingRecord | undefined>(existingBooking);

  const selectedRoom = ROOM_TYPES.find((r) => r.id === roomId) ?? ROOM_TYPES[1];
  const roomSubtotal = selectedRoom.rate * nights;
  const breakfastTotal = breakfast ? 10 * guests * nights : 0;
  const shuttleTotal = shuttle ? 25 * guests : 0;
  const grandTotal = roomSubtotal + breakfastTotal + shuttleTotal;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const trimmedName = guestName.trim();
    if (!trimmedName) {
      setError('Please enter the guest full name.');
      return;
    }
    if (nights < 1 || nights > 30) {
      setError('Stay length must be between 1 and 30 nights.');
      return;
    }
    if (guests < 1) {
      setError('Please enter at least 1 guest.');
      return;
    }
    if (guests > selectedRoom.maxGuests) {
      setError(
        `A ${selectedRoom.name} takes up to ${selectedRoom.maxGuests} guest(s). Apologize politely and select a larger option like the Family Rainforest Suite.`
      );
      return;
    }

    const code = `LB-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const summaryText = `${trimmedName}, ${selectedRoom.name}, ${guests} guest(s), ${nights} night(s) from ${checkIn}, total $${grandTotal} (${code}).`;
    const record: BookingRecord = {
      guestName: trimmedName,
      email: email.trim(),
      checkIn,
      nights,
      guests,
      roomId,
      breakfast,
      shuttle,
      specialRequest: specialRequest.trim(),
      total: grandTotal,
      confirmationCode: code,
      summaryText,
    };

    setConfirmed(record);
    onConfirmBooking(record);
  };

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Hour 4 · Interactive Reservation Desk
        </p>
        <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Lake Breeze Lodge Booking Practice
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Choose a room, verify guest capacity, calculate the total rate, and generate a confirmation code.
        </p>
      </div>

      {/* Room showcase grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ROOM_TYPES.map((room) => {
          const active = room.id === roomId;
          return (
            <button
              key={room.id}
              type="button"
              onClick={() => {
                setRoomId(room.id);
                setError('');
              }}
              className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition active:scale-[0.99] ${
                active
                  ? 'border-teal-700 bg-teal-50/40 ring-2 ring-teal-500/20 dark:border-teal-400 dark:bg-teal-950/30'
                  : 'border-stone-200 bg-white hover:border-teal-500/50 dark:border-emerald-950/70 dark:bg-[#111C1A]'
              }`}
            >
              <div className="relative h-32 w-full overflow-hidden">
                {room.image ? (
                  <ImageWithFallback
                    src={room.image}
                    alt={room.imageAlt}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col justify-between p-4 text-white ${
                      room.id === 'single'
                        ? 'bg-gradient-to-br from-emerald-800 via-teal-800 to-slate-900'
                        : 'bg-gradient-to-br from-slate-800 via-teal-900 to-amber-900'
                    }`}
                  >
                    <BedDouble className="h-6 w-6 opacity-80" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-medium text-teal-200 uppercase">{room.view}</p>
                      <p className="font-display text-sm font-semibold">{room.beds}</p>
                    </div>
                  </div>
                )}
                {active && (
                  <span className="absolute top-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-teal-700 text-white shadow-sm">
                    <Check className="h-4 w-4" />
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {room.name}
                    </h3>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Up to {room.maxGuests} guest(s) · {room.view}
                  </p>
                </div>
                <p className="mt-3 font-mono text-base font-bold text-teal-700 tabular-nums dark:text-teal-400">
                  ${room.rate}
                  <span className="font-sans text-xs font-normal text-slate-500 dark:text-slate-400"> / night</span>
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Booking Form + Live Receipt */}
      <form
        onSubmit={handleConfirm}
        className="grid gap-6 lg:grid-cols-[1.35fr_0.9fr]"
      >
        <div className="space-y-4 rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="bk-name" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Guest full name *
              </label>
              <input
                id="bk-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g., Laura Mora"
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="bk-email" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Guest email (optional)
              </label>
              <input
                id="bk-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="guest@example.com"
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="bk-date" className="flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-200">
                <Calendar className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                <span>Check-in date</span>
              </label>
              <input
                id="bk-date"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3 text-sm text-slate-900 tabular-nums focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="bk-nights" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Nights
              </label>
              <input
                id="bk-nights"
                type="number"
                min={1}
                max={30}
                value={nights}
                onChange={(e) => setNights(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 text-sm text-slate-900 tabular-nums focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="bk-guests" className="flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-200">
                <Users className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                <span>Guests</span>
              </label>
              <input
                id="bk-guests"
                type="number"
                min={1}
                max={6}
                value={guests}
                onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 text-sm text-slate-900 tabular-nums focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex min-h-[52px] cursor-pointer items-center justify-between rounded-xl border border-stone-200 bg-stone-50/60 px-4 py-2.5 dark:border-slate-700 dark:bg-slate-900/50">
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100">Add full breakfast</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">$10 / guest / night</p>
              </div>
              <input
                type="checkbox"
                checked={breakfast}
                onChange={(e) => setBreakfast(e.target.checked)}
                className="h-5 w-5 accent-teal-700"
              />
            </label>

            <label className="flex min-h-[52px] cursor-pointer items-center justify-between rounded-xl border border-stone-200 bg-stone-50/60 px-4 py-2.5 dark:border-slate-700 dark:bg-slate-900/50">
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100">Airport shuttle transfer</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">$25 / guest (one-way)</p>
              </div>
              <input
                type="checkbox"
                checked={shuttle}
                onChange={(e) => setShuttle(e.target.checked)}
                className="h-5 w-5 accent-teal-700"
              />
            </label>
          </div>

          <div>
            <label htmlFor="bk-req" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              Special requests (optional)
            </label>
            <input
              id="bk-req"
              type="text"
              value={specialRequest}
              onChange={(e) => setSpecialRequest(e.target.value)}
              placeholder="e.g., Non-smoking, ground floor, early check-in, vegetarian breakfast"
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800 dark:bg-rose-950/50 dark:text-rose-200">
              {error}
            </p>
          )}
        </div>

        {/* Live Quote Summary */}
        <aside className="flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
          <div>
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              Reservation Summary
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
              {selectedRoom.name}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {selectedRoom.beds} · Max {selectedRoom.maxGuests} guest(s)
            </p>

            <dl className="mt-5 space-y-2.5 border-y border-stone-100 py-4 text-sm tabular-nums dark:border-slate-800">
              <div className="flex justify-between text-slate-700 dark:text-slate-300">
                <dt>${selectedRoom.rate} × {nights} night(s)</dt>
                <dd className="font-mono font-medium">${roomSubtotal}</dd>
              </div>
              {breakfast && (
                <div className="flex justify-between text-slate-700 dark:text-slate-300">
                  <dt>Breakfast ({guests} × {nights} nights)</dt>
                  <dd className="font-mono font-medium">${breakfastTotal}</dd>
                </div>
              )}
              {shuttle && (
                <div className="flex justify-between text-slate-700 dark:text-slate-300">
                  <dt>Shuttle transfer ({guests} guest)</dt>
                  <dd className="font-mono font-medium">${shuttleTotal}</dd>
                </div>
              )}
              <div className="flex justify-between border-t border-stone-100 pt-2.5 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-white">
                <dt>Estimated Total</dt>
                <dd className="font-mono text-teal-700 dark:text-teal-400">${grandTotal}</dd>
              </div>
            </dl>

            {confirmed && (
              <div className="mt-4 rounded-2xl border border-emerald-300 bg-emerald-50/80 p-4 dark:border-emerald-800 dark:bg-emerald-950/40">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 uppercase dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Confirmed · {confirmed.confirmationCode}</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-emerald-950 dark:text-emerald-100">
                  {confirmed.summaryText}
                </p>
              </div>
            )}
          </div>

          <div className="mt-5 space-y-2.5">
            <button
              type="submit"
              className="min-h-[48px] w-full rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white transition hover:bg-teal-800 active:scale-[0.98] dark:bg-teal-500 dark:text-slate-950"
            >
              Confirm reservation
            </button>
            {confirmed && (
              <button
                type="button"
                onClick={onGoToWriting}
                className="min-h-[44px] w-full rounded-xl border border-stone-200 bg-stone-50 px-5 text-sm font-semibold text-slate-800 transition hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                Write confirmation email →
              </button>
            )}
          </div>
        </aside>
      </form>
    </section>
  );
}

interface WritingViewProps {
  message: string;
  booking?: BookingRecord;
  rubric: Record<number, number>;
  onMessageChange: (text: string) => void;
  onRubricChange: (index: number, score: number) => void;
}

export function WritingView({
  message,
  booking,
  rubric,
  onMessageChange,
  onRubricChange,
}: WritingViewProps) {
  const words = (message.match(/\S+/g) || []).length;
  const inGoal = words >= 50 && words <= 70;

  const insertStarter = (sentence: string) => {
    const next = message.trim() ? `${message.trim()} ${sentence}` : sentence;
    onMessageChange(next);
  };

  const fillFromBooking = () => {
    if (!booking) return;
    const roomName = ROOM_TYPES.find((r) => r.id === booking.roomId)?.name ?? booking.roomId;
    const draft = `Dear Mr./Ms. ${booking.guestName}, Thank you for choosing Lake Breeze Lodge. I am pleased to confirm your reservation for ${booking.nights} night(s) starting ${booking.checkIn} in a ${roomName} for ${booking.guests} guest(s). Your total is $${booking.total}${booking.breakfast ? ' with breakfast included' : ''}. Your confirmation code is ${booking.confirmationCode}. Please contact us if you have any special requests.`;
    onMessageChange(draft);
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
      <div className="space-y-4 rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs sm:p-7 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              Hour 4 · Written Confirmation
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Write a Guest Confirmation Message
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Target length: <strong className="text-slate-900 dark:text-white">50–70 words</strong>. Include greeting, dates, room type, rate, and contact invitation.
            </p>
          </div>
          {booking && (
            <button
              type="button"
              onClick={fillFromBooking}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-teal-700/10 px-3.5 text-xs font-semibold text-teal-800 hover:bg-teal-700/20 dark:bg-teal-400/15 dark:text-teal-300"
            >
              <Sparkles className="h-4 w-4" />
              <span>Draft from my booking</span>
            </button>
          )}
        </div>

        {/* Starter sentence buttons */}
        <div>
          <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            Tap any starter line to insert it:
          </p>
          <div className="flex flex-wrap gap-2">
            {MODEL_SENTENCES.map((line) => (
              <button
                key={line}
                type="button"
                onClick={() => insertStarter(line)}
                className="min-h-[38px] rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-left text-xs font-medium text-slate-700 transition hover:border-teal-500 hover:bg-teal-50/60 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-200 dark:hover:border-teal-400"
              >
                + {line}
              </button>
            ))}
          </div>
        </div>

        <textarea
          rows={7}
          value={message}
          onChange={(e) => onMessageChange(e.target.value)}
          placeholder="Dear Mr./Ms. Vargas, Thank you for choosing Lake Breeze Lodge…"
          className="w-full rounded-2xl border border-stone-300 bg-stone-50/60 p-4 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-900/60 dark:text-white"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold tabular-nums">
            <span className={inGoal ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-300'}>
              {words} words
            </span>
            <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
              {inGoal ? '· Goal reached (50–70)' : '· Goal: 50–70 words'}
            </span>
          </div>
          <div className="h-2 w-40 overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
            <div
              className={`h-full rounded-full transition-all ${
                inGoal ? 'bg-emerald-600' : words > 70 ? 'bg-amber-500' : 'bg-teal-600'
              }`}
              style={{ width: `${Math.min(100, (words / 70) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Self-Assessment Rubric */}
      <aside className="rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Self-Assessment Rubric (1–4)
        </p>
        <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
          Evaluate Your Performance
        </h3>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          1 = Beginning · 2 = Developing · 3 = Good · 4 = Excellent
        </p>

        <div className="mt-5 space-y-4">
          {RUBRIC_CRITERIA.map((criterion, i) => {
            const current = rubric[i] || 0;
            return (
              <div key={criterion} className="border-b border-stone-100 pb-3.5 last:border-b-0 dark:border-slate-800">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                  {criterion}
                </p>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((score) => (
                    <button
                      key={score}
                      type="button"
                      onClick={() => onRubricChange(i, score)}
                      className={`min-h-[42px] rounded-xl border font-mono text-sm font-semibold tabular-nums transition active:scale-95 ${
                        current === score
                          ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                          : 'border-stone-200 bg-stone-50 text-slate-700 hover:border-teal-500/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      {score}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </aside>
    </section>
  );
}

interface BooksViewProps {
  bookNotes: Record<number, string>;
  onNoteChange: (index: number, note: string) => void;
}

export function BooksView({ bookNotes, onNoteChange }: BooksViewProps) {
  return (
    <section className="space-y-5">
      <div className="rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A] sm:p-7">
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Hour 4 · Coursebook Integration
        </p>
        <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Role-Play Tasks With Your Books
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Write your dialogue outline or key phrases for each book task. Notes are saved automatically in your evidence report.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {BOOK_TASKS.map((task) => (
          <article
            key={task.id}
            className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]"
          >
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                <BookOpen className="h-3.5 w-3.5 shrink-0" />
                <span>{task.pages}</span>
              </p>
              <h3 className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                {task.book}
              </h3>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{task.prompt}</p>
              <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                {task.checklist.map((item) => (
                  <li key={item} className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <textarea
              rows={3}
              value={bookNotes[task.id] || ''}
              onChange={(e) => onNoteChange(task.id, e.target.value)}
              placeholder="Write your notes or dialogue lines for this task…"
              className="mt-4 w-full rounded-xl border border-stone-200 bg-stone-50/70 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900/50 dark:text-white"
            />
          </article>
        ))}
      </div>
    </section>
  );
}

export function BookPagesView() {
  const [selectedRefIdx, setSelectedRefIdx] = useState(0);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [scale, setScale] = useState(1.25);
  const [status, setStatus] = useState('Choose a course PDF from your device to view pages locally.');
  const [isLoading, setIsLoading] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pdfDocRef = useRef<import('pdfjs-dist').PDFDocumentProxy | null>(null);

  const activeRef = BOOK_PDF_REFS[selectedRefIdx];

  const renderPage = async (pageNum: number, targetScale = scale) => {
    const doc = pdfDocRef.current;
    const canvas = canvasRef.current;
    if (!doc || !canvas) return;
    const clamped = Math.min(Math.max(1, pageNum), doc.numPages);
    setCurrentPage(clamped);
    setIsLoading(true);
    try {
      const page = await doc.getPage(clamped);
      const viewport = page.getViewport({ scale: targetScale });
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        await page.render({ canvasContext: ctx, viewport, canvas }).promise;
      }
      setStatus(`PDF page ${clamped} of ${doc.numPages}`);
    } catch {
      setStatus('Could not render that page.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;
    setIsLoading(true);
    setStatus('Opening PDF locally on your device…');
    try {
      const pdfjsLib = await import('pdfjs-dist');
      pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
        'pdfjs-dist/build/pdf.worker.min.mjs',
        import.meta.url
      ).toString();
      const buffer = await file.arrayBuffer();
      const doc = await pdfjsLib.getDocument({ data: buffer }).promise;
      pdfDocRef.current = doc;
      setNumPages(doc.numPages);
      const targetPage = Math.min(activeRef.pages[0] || 1, doc.numPages);
      await renderPage(targetPage, scale);
    } catch {
      setStatus('That file could not be opened as a PDF.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="space-y-5">
      <div className="rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A] sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              Hour 4 · Local PDF Reader
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Open Your Coursebook Pages
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Your PDF stays strictly on your phone or computer — nothing is uploaded anywhere.
            </p>
          </div>
          <label className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950">
            <Upload className="h-4 w-4" />
            <span>Open PDF file</span>
            <input
              type="file"
              accept="application/pdf"
              className="sr-only"
              onChange={(e) => void handleFileChange(e.target.files?.[0])}
            />
          </label>
        </div>

        {/* Book selector & page jump buttons */}
        <div className="mt-5 space-y-3 border-t border-stone-100 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap gap-2">
            {BOOK_PDF_REFS.map((ref, idx) => (
              <button
                key={ref.title}
                type="button"
                onClick={() => {
                  setSelectedRefIdx(idx);
                  if (pdfDocRef.current) void renderPage(ref.pages[0], scale);
                }}
                className={`min-h-[40px] rounded-xl border px-3.5 text-xs font-semibold transition ${
                  idx === selectedRefIdx
                    ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                    : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {ref.shortName}
              </button>
            ))}
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Reference file: <strong className="text-slate-800 dark:text-slate-200">{activeRef.title}</strong>
          </p>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">Suggested pages:</span>
            {activeRef.pages.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => void renderPage(p, scale)}
                disabled={numPages === 0}
                className={`min-h-[38px] min-w-[38px] rounded-lg border font-mono text-xs font-semibold tabular-nums transition disabled:opacity-45 ${
                  currentPage === p && numPages > 0
                    ? 'border-teal-700 bg-teal-50 text-teal-800 dark:border-teal-400 dark:bg-teal-950/60 dark:text-teal-200'
                    : 'border-stone-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Viewer toolbar + Canvas */}
      <div className="overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 px-4 py-3 dark:border-slate-800">
          <span className="text-xs font-medium text-slate-600 tabular-nums dark:text-slate-300">
            {isLoading ? 'Rendering…' : status}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => void renderPage(currentPage - 1, scale)}
              disabled={numPages === 0 || currentPage <= 1}
              aria-label="Previous page"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-stone-200 text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => void renderPage(currentPage + 1, scale)}
              disabled={numPages === 0 || currentPage >= numPages}
              aria-label="Next page"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-stone-200 text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                const next = Math.max(0.75, scale - 0.25);
                setScale(next);
                void renderPage(currentPage, next);
              }}
              disabled={numPages === 0}
              aria-label="Zoom out"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-stone-200 text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                const next = Math.min(2.25, scale + 0.25);
                setScale(next);
                void renderPage(currentPage, next);
              }}
              disabled={numPages === 0}
              aria-label="Zoom in"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-stone-200 text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex min-h-[260px] items-center justify-center overflow-auto bg-stone-100/70 p-4 dark:bg-slate-950/60">
          <canvas
            ref={canvasRef}
            className={numPages > 0 ? 'max-w-full rounded-lg shadow-sm' : 'hidden'}
          />
          {numPages === 0 && (
            <div className="text-center text-sm text-slate-500 dark:text-slate-400">
              <FileText className="mx-auto mb-2 h-8 w-8 opacity-40" />
              <p>Select a coursebook PDF above to display pages here.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface SummaryViewProps {
  progress: ProgressData;
  completedCount: number;
  totalSteps: number;
  onCheckpointSelect: (choice: 'yes' | 'practice' | 'help') => void;
  onCheckpointNoteChange: (text: string) => void;
}

export function SummaryView({
  progress,
  completedCount,
  totalSteps,
  onCheckpointSelect,
  onCheckpointNoteChange,
}: SummaryViewProps) {
  const [copied, setCopied] = useState(false);

  const reportText = [
    'TOURISM ENGLISH ACADEMY · CTP Tronadora · 10th Grade · Topic 1',
    `Student: ${progress.name || '(not entered)'}`,
    `Date: ${new Date().toLocaleDateString()}`,
    `Progress: ${completedCount}/${totalSteps} steps completed`,
    `Quiz Score: ${progress.quiz ?? '-'}/${progress.quizTotal ?? 12}`,
    `Memory Best: ${progress.bestMemoryMoves ? `${progress.bestMemoryMoves} moves` : '-'}`,
    `Booking: ${progress.booking?.summaryText || progress.bk || '-'}`,
    '',
    'CHECKPOINTS:',
    ...([1, 2, 3, 4] as const).map(
      (h) =>
        `Hour ${h} (I can ${HOUR_META[h].canDo}): ${progress.checkpoints[h] || '-'}${
          progress.checkpointNotes[h] ? ` | Need help: ${progress.checkpointNotes[h]}` : ''
        }`
    ),
    '',
    'SELF-ASSESSMENT RUBRIC (1–4):',
    ...RUBRIC_CRITERIA.map((r, i) => `${r}: ${progress.rubric[i] || '-'}`),
    '',
    'CONFIRMATION MESSAGE:',
    progress.msg || '-',
    '',
    'ROLE-PLAY NOTES:',
    ...BOOK_TASKS.map((t, i) =>
      progress.bookNotes[i] ? `Task ${i + 1} (${t.pages}): ${progress.bookNotes[i]}` : ''
    ).filter(Boolean),
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = reportText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = (progress.name || 'student').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    a.href = url;
    a.download = `tourism-english-topic1-${safeName}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="no-print">
        <CheckpointCard
          hour={4}
          value={progress.checkpoints[4]}
          note={progress.checkpointNotes[4] || ''}
          onSelect={onCheckpointSelect}
          onNoteChange={onCheckpointNoteChange}
        />
      </div>

      <section className="print-full rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs sm:p-7 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              Student Evidence Report
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Ready to Share With Your Teacher
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Copy, download as text, or print / save as PDF to submit your completed Topic 1 work.
            </p>
          </div>

          <div className="no-print flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copied!' : 'Copy report'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 text-sm font-semibold text-slate-800 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <Download className="h-4 w-4" />
              <span>Download .txt</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 text-sm font-semibold text-slate-800 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <Printer className="h-4 w-4" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>

        <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-2xl border border-stone-200 bg-stone-50 p-4 font-mono text-xs leading-relaxed text-slate-800 sm:text-sm dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200">
          {reportText}
        </pre>
      </section>
    </div>
  );
}
