import { useMemo, useState } from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  FileText,
  Mail,
  Phone,
  Printer,
  RotateCcw,
  Utensils,
  Volume2,
  XCircle,
} from 'lucide-react';
import { NATO_ALPHABET, PHONE_DICTATION_CASES } from '../../data/unit1SubtopicsData';
import { audioEngine } from '../../utils/audio';

interface LabProps {
  onComplete: () => void;
}

// ═════════════════════════════════════════════════════════════════════════════
// 1.1 IN-PERSON RESERVATION DESK LAB (Hotel · Restaurant · Travel Agency)
// ═════════════════════════════════════════════════════════════════════════════
export function InPersonDeskLab({ onComplete }: LabProps) {
  const [channel, setChannel] = useState<'hotel' | 'restaurant' | 'agency'>('hotel');
  const [guestName, setGuestName] = useState('Elena Mora');
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('May 15');
  const [option, setOption] = useState('Twin Room ($90/night)');
  const [nightsOrTime, setNightsOrTime] = useState(2);
  const [extraRequest, setExtraRequest] = useState('Breakfast included & quiet floor');
  const [copied, setCopied] = useState(false);

  const channelPresets = {
    hotel: {
      options: [
        { label: 'Single Room ($70/night)', rate: 70 },
        { label: 'Twin Room ($90/night)', rate: 90 },
        { label: 'Lake-View Double ($105/night)', rate: 105 },
        { label: 'Tropical Suite ($145/night)', rate: 145 },
      ],
      defaultRequest: 'Breakfast included & quiet floor',
    },
    restaurant: {
      options: [
        { label: 'Indoor Main Dining ($22/guest est.)', rate: 22 },
        { label: 'Terrace Lake View ($25/guest est.)', rate: 25 },
        { label: 'Private Dining Room ($32/guest est.)', rate: 32 },
      ],
      defaultRequest: 'One high chair & gluten-free menu',
    },
    agency: {
      options: [
        { label: 'Arenal Volcano & Hot Springs ($65/person)', rate: 65 },
        { label: 'Hanging Bridges Walk ($48/person)', rate: 48 },
        { label: 'Lake Arenal Boat Tour ($55/person)', rate: 55 },
      ],
      defaultRequest: 'Lobby pickup at 7:30 a.m. & bilingual guide',
    },
  };

  const activeList = channelPresets[channel].options;
  const activeOption = activeList.find((o) => o.label === option) ?? activeList[0];

  const subtotal =
    channel === 'hotel'
      ? activeOption.rate * Math.max(1, nightsOrTime)
      : activeOption.rate * Math.max(1, guests);
  const serviceFee = channel === 'restaurant' ? subtotal * 0.1 : 0;
  const ivaTax = subtotal * 0.13;
  const total = subtotal + serviceFee + ivaTax;

  const spokenScript = useMemo(() => {
    const cleanName = guestName.trim() || 'our guest';
    if (channel === 'hotel') {
      return `Good afternoon, ${cleanName}! To confirm your walk-in reservation at Lake Breeze Lodge: ${activeOption.label.split(' (')[0]} for ${nightsOrTime} night${nightsOrTime === 1 ? '' : 's'} starting ${date}, for ${guests} guest${guests === 1 ? '' : 's'}. Special request noted: ${extraRequest}. Your total including 13% IVA is $${total.toFixed(2)}. Check-in is at 2:00 p.m. and parking is free. Welcome!`;
    }
    if (channel === 'restaurant') {
      return `Good evening, ${cleanName}! We have confirmed your table at Fogón Tronadora on ${date} at 7:00 p.m. for a party of ${guests} (${activeOption.label.split(' (')[0]}). Special request noted: ${extraRequest}. The estimated check including 10% service charge and 13% IVA is $${total.toFixed(2)}. We look forward to welcoming you!`;
    }
    return `Wonderful, ${cleanName}! Your ${activeOption.label.split(' (')[0]} is reserved for ${date} for ${guests} traveler${guests === 1 ? '' : 's'}. Special request noted: ${extraRequest}. Total including 13% IVA is $${total.toFixed(2)}. Free cancellation applies up to 48 hours before departure. Here is your printed itinerary!`;
  }, [channel, guestName, guests, date, activeOption.label, nightsOrTime, extraRequest, total]);

  const switchChannel = (next: 'hotel' | 'restaurant' | 'agency') => {
    setChannel(next);
    setOption(channelPresets[next].options[0].label);
    setExtraRequest(channelPresets[next].defaultRequest);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Hands-On Lab · Sub-Topic 1.1 (10 h)
        </p>
        <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
          In-Person Reservation Desk Builder
        </h3>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          Switch between Hotel, Restaurant, and Travel Agency counters to calculate real Costa Rican rates and generate a spoken confirmation script.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { id: 'hotel' as const, label: 'Hotel Desk', Icon: Building2 },
            { id: 'restaurant' as const, label: 'Restaurant Host', Icon: Utensils },
            { id: 'agency' as const, label: 'Travel Agency', Icon: Compass },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => switchChannel(id)}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition ${
                channel === id
                  ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                  : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Guest Name
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="mt-1 min-h-[42px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm font-normal text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Date
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="e.g., May 15"
              className="mt-1 min-h-[42px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm font-normal text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 sm:col-span-2">
            Service / Option
            <select
              value={activeOption.label}
              onChange={(e) => setOption(e.target.value)}
              className="mt-1 min-h-[42px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm font-normal text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              {activeList.map((o) => (
                <option key={o.label} value={o.label}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Number of Guests
            <input
              type="number"
              min={1}
              max={20}
              value={guests}
              onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
              className="mt-1 min-h-[42px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 font-mono text-sm font-normal text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          {channel === 'hotel' && (
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Number of Nights
              <input
                type="number"
                min={1}
                max={30}
                value={nightsOrTime}
                onChange={(e) => setNightsOrTime(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 font-mono text-sm font-normal text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </label>
          )}
          <label className={`text-xs font-semibold text-slate-700 dark:text-slate-300 ${channel === 'hotel' ? 'sm:col-span-2' : ''}`}>
            Special Request / Policy Note
            <input
              type="text"
              value={extraRequest}
              onChange={(e) => setExtraRequest(e.target.value)}
              className="mt-1 min-h-[42px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm font-normal text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
        </div>
      </section>

      <aside className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div>
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Live Counter Quote &amp; Spoken Script
          </p>
          <dl className="mt-3 space-y-1.5 rounded-2xl border border-stone-200 bg-stone-50/70 p-4 text-xs tabular-nums dark:border-slate-800 dark:bg-slate-900/50">
            <div className="flex justify-between">
              <dt className="text-slate-600 dark:text-slate-300">Subtotal</dt>
              <dd className="font-mono font-semibold">${subtotal.toFixed(2)}</dd>
            </div>
            {channel === 'restaurant' && (
              <div className="flex justify-between">
                <dt className="text-slate-600 dark:text-slate-300">Service charge (10%)</dt>
                <dd className="font-mono font-semibold">${serviceFee.toFixed(2)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-slate-600 dark:text-slate-300">IVA tax (13%)</dt>
              <dd className="font-mono font-semibold">${ivaTax.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between border-t border-stone-200 pt-2 text-sm font-bold text-slate-900 dark:border-slate-700 dark:text-white">
              <dt>Total Due</dt>
              <dd className="font-mono text-teal-700 dark:text-teal-400">${total.toFixed(2)}</dd>
            </div>
          </dl>

          <p className="mt-4 rounded-2xl border border-dashed border-teal-500/40 bg-teal-50/50 p-4 text-sm leading-relaxed text-slate-800 dark:bg-teal-950/25 dark:text-slate-200">
            “{spokenScript}”
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              void audioEngine.playClip({
                id: `u1t1-script-${channel}`,
                label: 'Counter Confirmation Script',
                fallbackText: spokenScript,
              });
              onComplete();
            }}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
          >
            <Volume2 className="h-4 w-4" />
            <span>Play Script (device voice)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              void navigator.clipboard?.writeText(spokenScript);
              setCopied(true);
              onComplete();
              setTimeout(() => setCopied(false), 1800);
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-4 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </aside>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// 1.2 PHONE RESERVATIONS LAB (NATO Phonetic Encoder + Call Dictation)
// ═════════════════════════════════════════════════════════════════════════════
export function PhoneCallLab({ onComplete }: LabProps) {
  const [nameInput, setNameInput] = useState('WHITMAN');
  const [caseIdx, setCaseIdx] = useState(0);
  const [typedSurname, setTypedSurname] = useState('');
  const [typedPhone, setTypedPhone] = useState('');
  const [checked, setChecked] = useState(false);

  const activeCase = PHONE_DICTATION_CASES[caseIdx];
  const letters = nameInput.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 14).split('');
  const natoWords = letters.map((ch) => ({ ch, word: NATO_ALPHABET[ch] ?? ch }));
  const natoSpoken = natoWords.map((w) => w.word).join(', ');

  const surnameMatch = typedSurname.trim().toUpperCase() === activeCase.surname;
  const phoneDigitsClean = (s: string) => s.replace(/\D/g, '');
  const phoneMatch = phoneDigitsClean(typedPhone) === phoneDigitsClean(activeCase.phone);

  const playCaseAudio = () => {
    const spelled = activeCase.surname
      .split('')
      .map((ch) => NATO_ALPHABET[ch] ?? ch)
      .join(', ');
    const phoneSpoken = activeCase.phone
      .replace('+', 'plus ')
      .split('')
      .map((ch) => (ch === '-' ? ' , ' : ch))
      .join(' ');
    void audioEngine.playClip({
      id: `pd-audio-${activeCase.id}`,
      label: `Phone Dictation #${caseIdx + 1}`,
      fallbackText: `Hello, my surname is spelled: ${spelled}. My callback number is ${phoneSpoken}.`,
    });
    onComplete();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* NATO Phonetic Encoder */}
      <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="flex items-center gap-2">
          <Phone className="h-5 w-5 text-teal-700 dark:text-teal-400" />
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Hands-On Lab · NATO Phonetic Spelling
          </p>
        </div>
        <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
          Spell Any Guest Surname Clearly
        </h3>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          Type a guest surname to convert it into international aviation/hospitality phonetic words so B/P, M/N, and vowels are never confused on the phone.
        </p>

        <div className="mt-4 flex gap-2">
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="e.g., PICADO, SOLORZANO"
            className="min-h-[44px] flex-1 rounded-xl border border-stone-300 bg-stone-50 px-3.5 font-mono text-sm uppercase text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
          <button
            type="button"
            disabled={!natoWords.length}
            onClick={() => {
              void audioEngine.playClip({
                id: 'nato-encode',
                label: `NATO: ${letters.join('')}`,
                fallbackText: natoSpoken,
              });
              onComplete();
            }}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white disabled:opacity-40 dark:bg-teal-500 dark:text-slate-950"
          >
            <Volume2 className="h-4 w-4" />
            <span>Speak</span>
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {natoWords.length === 0 ? (
            <p className="text-xs text-slate-400">Enter letters A–Z above to generate phonetic spelling.</p>
          ) : (
            natoWords.map((item, idx) => (
              <div
                key={`${item.ch}-${idx}`}
                className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-center dark:border-slate-700 dark:bg-slate-900"
              >
                <p className="font-mono text-sm font-bold text-teal-700 dark:text-teal-400">{item.ch}</p>
                <p className="text-[11px] font-medium text-slate-700 dark:text-slate-300">{item.word}</p>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Phone Call Ear-Training Dictation */}
      <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Call Log Challenge {caseIdx + 1}/{PHONE_DICTATION_CASES.length}
        </p>
        <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
          Take a Caller’s Name &amp; Phone by Ear
        </h3>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          Context: <strong>{activeCase.clue}</strong>
        </p>

        <button
          type="button"
          onClick={playCaseAudio}
          className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700/10 px-4 text-sm font-semibold text-teal-800 hover:bg-teal-700/20 dark:bg-teal-400/15 dark:text-teal-300"
        >
          <Volume2 className="h-4 w-4" />
          <span>Listen to Caller Spelling &amp; Number (device voice)</span>
        </button>

        <div className="mt-4 space-y-3">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Caller Surname (letters only)
            <input
              type="text"
              value={typedSurname}
              onChange={(e) => {
                setTypedSurname(e.target.value);
                setChecked(false);
              }}
              placeholder="Type surname you heard…"
              className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 font-mono text-sm uppercase text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Callback Number (include country code)
            <input
              type="text"
              value={typedPhone}
              onChange={(e) => {
                setTypedPhone(e.target.value);
                setChecked(false);
              }}
              placeholder="e.g., +1-555-..."
              className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setChecked(true);
                onComplete();
              }}
              className="min-h-[44px] flex-1 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
            >
              Verify Call Log
            </button>
            <button
              type="button"
              onClick={() => {
                setCaseIdx((i) => (i + 1) % PHONE_DICTATION_CASES.length);
                setTypedSurname('');
                setTypedPhone('');
                setChecked(false);
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-stone-200 px-4 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Next Caller</span>
            </button>
          </div>

          {checked && (
            <div className="space-y-1.5 rounded-2xl border border-stone-200 bg-stone-50 p-3 text-xs dark:border-slate-700 dark:bg-slate-900">
              <p className="flex items-center gap-1.5 font-semibold">
                {surnameMatch ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <XCircle className="h-4 w-4 text-rose-600" />
                )}
                <span>
                  Surname: {surnameMatch ? 'Exact match!' : `Expected ${activeCase.surname}`}
                </span>
              </p>
              <p className="flex items-center gap-1.5 font-semibold">
                {phoneMatch ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <XCircle className="h-4 w-4 text-rose-600" />
                )}
                <span>
                  Number: {phoneMatch ? 'Exact match!' : `Expected ${activeCase.phone}`}
                </span>
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 6-Step Polite Phone Call Script Flow */}
      <section className="lg:col-span-2 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Polite Phone Call Script Flow
        </p>
        <h4 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-white">
          Follow These 6 Steps on Every Incoming Call
        </h4>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['1. Opening', '“Good morning, Lake Breeze Lodge, this is [Name] speaking. How may I assist you?”'],
            ['2. Hold Permission', '“Would you mind holding for just a moment while I check availability?”'],
            ['3. Return & Clarify', '“Thank you for holding! Could you spell your surname using the phonetic alphabet?”'],
            ['4. Offer Options', '“We have a twin room at $90 per night including breakfast. Does that work for you?”'],
            ['5. Full Read-Back', '“To confirm: twin room, Friday to Sunday, callback +1-555-204-8812.”'],
            ['6. Code & Close', '“Your confirmation number is LBL-309. Thank you for calling Lake Breeze Lodge!”'],
          ].map(([step, line]) => (
            <div key={step} className="rounded-2xl border border-stone-200 bg-stone-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-teal-700 uppercase dark:text-teal-400">{step}</span>
                <button
                  type="button"
                  onClick={() => {
                    void audioEngine.playClip({ id: `call-step-${step}`, label: step, fallbackText: line });
                    onComplete();
                  }}
                  aria-label={`Play ${step}`}
                  className="text-teal-700 dark:text-teal-400"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">{line}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// 1.3 E-MAIL, LETTERS & FAX COMPOSER LAB
// ═════════════════════════════════════════════════════════════════════════════
export function EmailFaxComposerLab({ onComplete }: LabProps) {
  const [format, setFormat] = useState<'email' | 'letter' | 'fax'>('email');
  const [recipient, setRecipient] = useState('Ms. Sofia Navarro');
  const [refCode, setRefCode] = useState('LBL-620');
  const [checkIn, setCheckIn] = useState('May 12, 2026');
  const [checkOut, setCheckOut] = useState('May 14, 2026');
  const [roomInfo, setRoomInfo] = useState('1 Lake-View Double Room (2 adults, breakfast included)');
  const [totalRate, setTotalRate] = useState('$214.70 (incl. 13% IVA)');
  const [includePolicy, setIncludePolicy] = useState(true);
  const [copied, setCopied] = useState(false);

  const previewText = useMemo(() => {
    const policyLine = includePolicy
      ? 'Free cancellation applies up to 48 hours prior to arrival. A one-night no-show fee applies after that deadline.'
      : '';
    if (format === 'email') {
      return `Subject: Reservation Confirmation #${refCode} — ${checkIn} to ${checkOut} (${recipient})\n\nDear ${recipient},\n\nThank you for your inquiry. We are pleased to confirm your reservation at Lake Breeze Lodge:\n- Reference: #${refCode}\n- Arrival / Departure: ${checkIn} – ${checkOut}\n- Accommodation: ${roomInfo}\n- Total Rate: ${totalRate}\n${policyLine ? `\n${policyLine}\n` : ''}\nWe look forward to welcoming you to Tronadora, Costa Rica.\n\nBest regards,\nReservations Team · Lake Breeze Lodge`;
    }
    if (format === 'letter') {
      return `LAKE BREEZE LODGE · TRONADORA, COSTA RICA\nOfficial Letterhead Correspondence\nDate: ${checkIn}\nTo: ${recipient}\nRe: Formal Reservation Confirmation #${refCode}\n\nDear ${recipient},\n\nPer your written request, please find confirmed the following reservation details:\n- Dates: ${checkIn} through ${checkOut}\n- Service: ${roomInfo}\n- Total Confirmed Rate: ${totalRate}\n${policyLine ? `\nTerms & Conditions: ${policyLine}\n` : ''}\nPlease find enclosed our campus map and welcome brochure.\n\nSincerely yours,\nMr. Picado · Tourism Reservations Office`;
    }
    return `FAX COVER SHEET — LAKE BREEZE LODGE\nTO: ${recipient} | PAGES: 1 of 1\nREF #: ${refCode} | STATUS: ${checkOut ? 'COMPLETE' : 'MISSING CHECK-OUT'}\n\nCHECK-IN: ${checkIn}\nCHECK-OUT: ${checkOut || '________________ (REQUIRED)'}\nROOM DETAILS: ${roomInfo}\nTOTAL RATE: ${totalRate}\n${policyLine ? `POLICY: ${policyLine}\n` : ''}\nAUTHORIZED SIGNATURE: ____________________________`;
  }, [format, recipient, refCode, checkIn, checkOut, roomInfo, totalRate, includePolicy]);

  const checks = [
    { label: 'Recipient name & formal salutation included', ok: recipient.trim().length > 2 },
    { label: 'Reference / confirmation code present', ok: refCode.trim().length >= 3 },
    { label: 'Both arrival AND departure dates written clearly', ok: checkIn.trim().length > 3 && checkOut.trim().length > 3 },
    { label: 'Total rate & tax status clearly stated', ok: totalRate.trim().length > 2 },
    { label: 'Cancellation / no-show policy included', ok: includePolicy },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Hands-On Lab · Sub-Topic 1.3 (10 h)
        </p>
        <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
          Written Booking Composer
        </h3>

        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { id: 'email' as const, label: 'E-mail', Icon: Mail },
            { id: 'letter' as const, label: 'Formal Letter', Icon: FileText },
            { id: 'fax' as const, label: 'Fax Sheet', Icon: Printer },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setFormat(id)}
              className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold ${
                format === id
                  ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                  : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Recipient (Mr./Ms. Surname)
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm font-normal dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Reference #
            <input
              type="text"
              value={refCode}
              onChange={(e) => setRefCode(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 font-mono text-sm font-normal dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Arrival Date (write month!)
            <input
              type="text"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm font-normal dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Departure Date
            <input
              type="text"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm font-normal dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 sm:col-span-2">
            Room / Service Details
            <input
              type="text"
              value={roomInfo}
              onChange={(e) => setRoomInfo(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm font-normal dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 sm:col-span-2">
            Total Rate &amp; Tax Note
            <input
              type="text"
              value={totalRate}
              onChange={(e) => setTotalRate(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm font-normal dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 sm:col-span-2 dark:text-slate-300">
            <input
              type="checkbox"
              checked={includePolicy}
              onChange={(e) => setIncludePolicy(e.target.checked)}
              className="h-4 w-4 accent-teal-700"
            />
            <span>Include 48-hour cancellation &amp; no-show policy</span>
          </label>
        </div>

        <ul className="mt-4 space-y-1.5 border-t border-stone-100 pt-3 text-xs dark:border-slate-800">
          {checks.map((c) => (
            <li key={c.label} className="flex items-center gap-2">
              {c.ok ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
              )}
              <span className={c.ok ? 'text-slate-700 dark:text-slate-200' : 'font-semibold text-rose-700 dark:text-rose-400'}>
                {c.label}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <aside className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div>
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Live {format === 'email' ? 'E-mail' : format === 'letter' ? 'Formal Letter' : 'Fax Sheet'} Preview
          </p>
          <pre className="mt-3 whitespace-pre-wrap rounded-2xl border border-stone-200 bg-stone-50 p-4 font-sans text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
            {previewText}
          </pre>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              void audioEngine.playClip({
                id: `u1t3-preview-${format}`,
                label: 'Written Booking Confirmation',
                fallbackText: previewText,
              });
              onComplete();
            }}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
          >
            <Volume2 className="h-4 w-4" />
            <span>Read Aloud (device voice)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              void navigator.clipboard?.writeText(previewText);
              setCopied(true);
              onComplete();
              setTimeout(() => setCopied(false), 1800);
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-4 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
