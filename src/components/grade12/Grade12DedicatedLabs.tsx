import { useState } from 'react';
import { CheckCircle2, RotateCcw, Volume2, XCircle } from 'lucide-react';
import type { ExtendedSubtopicId } from '../../data/unit2SubtopicsData';
import { audioEngine } from '../../utils/audio';

interface LabProps {
  onComplete: () => void;
}

function SpeakButton({ text, id }: { text: string; id: string }) {
  return (
    <button
      type="button"
      onClick={() => void audioEngine.playClip({ id, label: 'Practice Voice', fallbackText: text })}
      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 text-xs font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
    >
      <Volume2 className="h-4 w-4" />
      <span>Listen (device voice)</span>
    </button>
  );
}

// 12th · U1 · 1.1 Concierge Directory & Service Standards Builder
function ConciergeDirectoryLab({ onComplete }: LabProps) {
  const [guest, setGuest] = useState('Mr. & Mrs. Chen');
  const [diningAlt, setDiningAlt] = useState<'main' | 'bistro'>('main');
  const [includeLaundry, setIncludeLaundry] = useState(true);
  const [includeSpa, setIncludeSpa] = useState(true);
  const [includeShuttle, setIncludeShuttle] = useState(false);

  const paidList = [
    includeLaundry ? 'express 4-hour laundry ($18 surcharge)' : null,
    includeSpa ? 'volcanic clay spa treatment (by appointment, $75)' : null,
    includeShuttle ? 'private airport shuttle ($95)' : null,
  ].filter(Boolean) as string[];

  const diningLine =
    diningAlt === 'main'
      ? 'Main Dining Room (smart-casual, à la carte 6–10 p.m.)'
      : 'Lakeview Terrace Bistro (relaxed, no dress code, 11 a.m.–9 p.m.)';

  const script = `Welcome, ${guest}! Complimentary buffet breakfast (6:30–10 a.m.), Wi-Fi, morning yoga, and the heated infinity pool (7 a.m.–9 p.m.) are included. For dinner, we recommend our ${diningLine}.${
    paidList.length > 0 ? ` Optional paid services selected: ${paidList.join(', ')}.` : ''
  }`;

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div>
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Interactive Practice Lab · 1.1 Hotel Services
        </p>
        <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">
          Concierge Directory &amp; Alternatives Builder
        </h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Guest Name
          <input value={guest} onChange={(e) => setGuest(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
        </label>
        <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Dining Alternative
          <div className="mt-1 flex gap-2">
            <button type="button" onClick={() => setDiningAlt('main')} className={`min-h-[40px] flex-1 rounded-xl border px-3 text-xs font-semibold ${diningAlt === 'main' ? 'border-teal-700 bg-teal-700 text-white' : 'border-stone-200 bg-stone-50 dark:border-slate-700 dark:bg-slate-900'}`}>Main Room</button>
            <button type="button" onClick={() => setDiningAlt('bistro')} className={`min-h-[40px] flex-1 rounded-xl border px-3 text-xs font-semibold ${diningAlt === 'bistro' ? 'border-teal-700 bg-teal-700 text-white' : 'border-stone-200 bg-stone-50 dark:border-slate-700 dark:bg-slate-900'}`}>Terrace Bistro</button>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-700 dark:text-slate-200">
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={includeLaundry} onChange={(e) => setIncludeLaundry(e.target.checked)} className="h-4 w-4 accent-teal-700" /> Express Laundry (+$18)</label>
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={includeSpa} onChange={(e) => setIncludeSpa(e.target.checked)} className="h-4 w-4 accent-teal-700" /> Spa Appointment (+$75)</label>
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={includeShuttle} onChange={(e) => setIncludeShuttle(e.target.checked)} className="h-4 w-4 accent-teal-700" /> Airport Shuttle (+$95)</label>
      </div>
      <div className="rounded-2xl border border-teal-600/25 bg-teal-50/60 p-4 text-sm dark:border-teal-500/30 dark:bg-teal-950/30">
        <p className="text-slate-800 dark:text-slate-100">“{script}”</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <SpeakButton text={script} id="g12t18-lab" />
          <button type="button" onClick={onComplete} className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white dark:bg-white dark:text-slate-950">
            <CheckCircle2 className="h-4 w-4" />
            <span>Mark Lab Complete</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// 12th · U1 · 1.2 Lake Arenal Activity Board & Safety Checker
function ActivityBoardLab({ onComplete }: LabProps) {
  const [weather, setWeather] = useState<'calm' | 'windy' | 'rainy'>('calm');
  const [gear, setGear] = useState({ jacket: true, waiver: true, drybag: false });

  const plan =
    weather === 'calm'
      ? { slot: '8:00 a.m. Guided Kayaking & SUP', backup: '6:00 a.m. Birdwatching walk + 7:00 p.m. Stargazing' }
      : weather === 'windy'
      ? { slot: 'Rescheduled open-water SUP → Forest Hike / Mountain Biking', backup: '4:00 p.m. Patacones Cooking Demo & 7:00 p.m. Marimba Night' }
      : { slot: 'High-cable Zip-lining paused due to gusts & lightning', backup: 'Indoor Coffee Tasting, Spa Appointment & Wildlife Movie Night' };

  const allReady = gear.jacket && gear.waiver && gear.drybag;
  const script = `Good morning! Current Lake Arenal status: ${weather}. Recommended highlight: ${plan.slot}. Alternative plan: ${plan.backup}. Before departure, confirm signed waiver forms, fastened life jackets, and sealed dry bags.`;

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div>
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Interactive Practice Lab · 1.2 Entertainment &amp; Sports
        </p>
        <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">
          Daily Activity Board &amp; Weather Advisory Planner
        </h2>
      </div>
      <div className="flex flex-wrap gap-2">
        {([
          ['calm', 'Calm Sunrise'],
          ['windy', 'Wind Advisory'],
          ['rainy', 'Heavy Rain / Storm'],
        ] as const).map(([key, label]) => (
          <button key={key} type="button" onClick={() => setWeather(key)} className={`min-h-[42px] rounded-xl border px-4 text-xs font-semibold ${weather === key ? 'border-teal-700 bg-teal-700 text-white' : 'border-stone-200 bg-stone-50 dark:border-slate-700 dark:bg-slate-900'}`}>
            {label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-700 dark:text-slate-200">
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={gear.jacket} onChange={(e) => setGear((g) => ({ ...g, jacket: e.target.checked }))} className="h-4 w-4 accent-teal-700" /> Life jackets / harnesses checked</label>
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={gear.waiver} onChange={(e) => setGear((g) => ({ ...g, waiver: e.target.checked }))} className="h-4 w-4 accent-teal-700" /> Waiver forms signed</label>
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={gear.drybag} onChange={(e) => setGear((g) => ({ ...g, drybag: e.target.checked }))} className="h-4 w-4 accent-teal-700" /> Dry bags issued</label>
      </div>
      <div className="rounded-2xl border border-teal-600/25 bg-teal-50/60 p-4 text-sm dark:border-teal-500/30 dark:bg-teal-950/30">
        <p className="font-semibold text-teal-800 dark:text-teal-300">{plan.slot}</p>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Backup / Evening: {plan.backup}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <SpeakButton text={script} id="g12t19-lab" />
          <button type="button" disabled={!allReady} onClick={onComplete} className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-slate-950">
            <CheckCircle2 className="h-4 w-4" />
            <span>{allReady ? 'Mark Lab Complete' : 'Check all 3 safety items'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// 12th · U1 · 1.3 MICE Room Layout & Quote Builder
function MiceLayoutQuoteLab({ onComplete }: LabProps) {
  const [attendees, setAttendees] = useState(32);
  const [goal, setGoal] = useState<'keynote' | 'laptop' | 'workshop'>('laptop');
  const [coffeeBreaks, setCoffeeBreaks] = useState(2);
  const [lunch, setLunch] = useState(true);
  const [avPack, setAvPack] = useState(true);

  const recommended =
    goal === 'keynote'
      ? { name: 'Theater Style', max: 100 }
      : goal === 'laptop'
      ? { name: 'Classroom Style', max: 45 }
      : { name: 'U-Shape Layout', max: 24 };

  const overCap = attendees > recommended.max;
  const subtotal = 180 + coffeeBreaks * attendees * 6 + (lunch ? attendees * 18 : 0) + (avPack ? 75 : 0);
  const total = subtotal * 1.13;
  const script = `For ${attendees} delegates focused on ${goal}, we recommend ${recommended.name} (capacity ${recommended.max}). ${
    overCap ? 'Because your group exceeds capacity, we suggest upgrading to Classroom or Theater style.' : 'This meets fire-safe capacity comfortably.'
  } Estimated total including ${coffeeBreaks} coffee break(s), ${lunch ? 'working lunch, ' : ''}${avPack ? 'projector & lapel mics, ' : ''}and 13% IVA is $${total.toFixed(2)}.`;

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div>
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Interactive Practice Lab · 1.3 Conferences &amp; MICE
        </p>
        <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">
          MICE Seating Layout &amp; Event Quote Builder
        </h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Attendees
          <input type="number" min={6} max={100} value={attendees} onChange={(e) => setAttendees(Math.max(6, Number(e.target.value) || 6))} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
        </label>
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Meeting Objective
          <select value={goal} onChange={(e) => setGoal(e.target.value as 'keynote' | 'laptop' | 'workshop')} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white">
            <option value="keynote">Keynote Talk (Max seats)</option>
            <option value="laptop">Laptop Training</option>
            <option value="workshop">Interactive Discussion</option>
          </select>
        </label>
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Coffee Breaks ($6/pp)
          <input type="number" min={0} max={3} value={coffeeBreaks} onChange={(e) => setCoffeeBreaks(Math.min(3, Math.max(0, Number(e.target.value) || 0)))} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
        </label>
      </div>
      <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-700 dark:text-slate-200">
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={lunch} onChange={(e) => setLunch(e.target.checked)} className="h-4 w-4 accent-teal-700" /> Working Lunch ($18/pp)</label>
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={avPack} onChange={(e) => setAvPack(e.target.checked)} className="h-4 w-4 accent-teal-700" /> Projector + Lapel Mics ($75)</label>
      </div>
      <div className={`rounded-2xl border p-4 text-xs ${overCap ? 'border-amber-400 bg-amber-50/70 dark:border-amber-700 dark:bg-amber-950/30' : 'border-teal-600/25 bg-teal-50/60 dark:border-teal-500/30 dark:bg-teal-950/30'}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono font-bold text-slate-900 dark:text-white">
          <span>Layout: {recommended.name} (max {recommended.max}) {overCap ? '⚠ OVER CAPACITY' : '✓ SAFE'}</span>
          <span className="text-base text-teal-800 dark:text-teal-300">Total (IVA 13%): ${total.toFixed(2)}</span>
        </div>
        <p className="mt-2 text-sm text-slate-800 dark:text-slate-100">“{script}”</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <SpeakButton text={script} id="g12t20-lab" />
          <button type="button" disabled={overCap} onClick={onComplete} className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-slate-950">
            <CheckCircle2 className="h-4 w-4" />
            <span>{overCap ? 'Switch layout to fit guests' : 'Mark Lab Complete'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// 12th · U2 · 2.1 Room Service & Food Express Order Ticket
function RoomServiceTicketLab({ onComplete }: LabProps) {
  const [channel, setChannel] = useState<'room' | 'express'>('room');
  const [location, setLocation] = useState('Room 214');
  const [dish, setDish] = useState('Grilled fish casado');
  const [allergy, setAllergy] = useState('No peanuts / gluten-free');
  const [payment, setPayment] = useState<'room' | 'card'>('room');
  const [readBackDone, setReadBackDone] = useState(false);

  const fee = channel === 'express' ? 3 : 0;
  const price = 14 + fee;
  const eta = channel === 'express' ? '30 minutes' : '25 minutes';
  const script = `Just to confirm your ${channel === 'express' ? 'Food Express' : 'Room Service'} order: one ${dish} (${allergy || 'no allergies'}) delivered to ${location}. Payment: ${
    payment === 'room' ? 'charge to room' : 'card on arrival'
  }. ${fee ? 'Includes $3 delivery fee. ' : ''}Total is $${price.toFixed(2)}, ETA ${eta}.`;

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div>
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Interactive Practice Lab · 2.1 Phone &amp; Room Service
        </p>
        <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">
          Order Ticket &amp; Read-Back Accuracy Checker
        </h2>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => { setChannel('room'); setLocation('Room 214'); }} className={`min-h-[40px] rounded-xl border px-4 text-xs font-semibold ${channel === 'room' ? 'border-teal-700 bg-teal-700 text-white' : 'border-stone-200 bg-stone-50 dark:border-slate-700 dark:bg-slate-900'}`}>Room Service</button>
        <button type="button" onClick={() => { setChannel('express'); setLocation('200m west of park church'); setPayment('card'); }} className={`min-h-[40px] rounded-xl border px-4 text-xs font-semibold ${channel === 'express' ? 'border-teal-700 bg-teal-700 text-white' : 'border-stone-200 bg-stone-50 dark:border-slate-700 dark:bg-slate-900'}`}>Food Express (+$3)</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          {channel === 'room' ? 'Room Number' : 'Address + Landmark'}
          <input value={location} onChange={(e) => setLocation(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
        </label>
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Dish ($14)
          <input value={dish} onChange={(e) => setDish(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
        </label>
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Allergy / Condiments
          <input value={allergy} onChange={(e) => setAllergy(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
        </label>
      </div>
      <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
        <input type="checkbox" checked={readBackDone} onChange={(e) => setReadBackDone(e.target.checked)} className="h-4 w-4 accent-teal-700" />
        Read back complete order, digits, allergy note &amp; ETA before sending to kitchen
      </label>
      <div className="rounded-2xl border border-teal-600/25 bg-teal-50/60 p-4 text-sm dark:border-teal-500/30 dark:bg-teal-950/30">
        <p className="text-slate-800 dark:text-slate-100">“{script}”</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <SpeakButton text={script} id="g12t21-lab" />
          <button type="button" disabled={!readBackDone} onClick={onComplete} className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-slate-950">
            <CheckCircle2 className="h-4 w-4" />
            <span>Mark Lab Complete</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// 12th · U2 · 2.2 Table-of-4 & LAST Service Recovery
function TableOfFourRecoveryLab({ onComplete }: LabProps) {
  const [seats, setSeats] = useState([
    { seat: 1, dish: 'Tenderloin', temp: 'Medium-rare', side: 'Sweet plantains', price: 22 },
    { seat: 2, dish: 'Sea bass', temp: 'Standard', side: 'Garden salad', price: 19 },
    { seat: 3, dish: 'Vegan casado', temp: 'Standard', side: 'Black beans', price: 15 },
    { seat: 4, dish: 'Chicken pasta', temp: 'Standard', side: 'Garlic bread', price: 17 },
  ]);
  const [lastSteps, setLastSteps] = useState({ listen: false, apologize: false, solve: false, thank: false });

  const subtotal = seats.reduce((sum, s) => sum + s.price, 0);
  const service10 = subtotal * 0.1;
  const total = subtotal + service10;
  const allLast = Object.values(lastSteps).every(Boolean);

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div>
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Interactive Practice Lab · 2.2 Restaurant Orders
        </p>
        <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">
          Table-of-4 Seat Ticket &amp; LAST Recovery
        </h2>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {seats.map((s, idx) => (
          <div key={s.seat} className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-xs dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
              <span>Seat #{s.seat}: {s.dish}</span>
              <span>${s.price}</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-slate-500">Temp:</span>
              {idx === 0 ? (
                <select value={s.temp} onChange={(e) => setSeats((prev) => prev.map((x, i) => (i === 0 ? { ...x, temp: e.target.value } : x)))} className="rounded-lg border border-stone-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                  <option>Medium-rare</option>
                  <option>Medium-well</option>
                  <option>Well-done</option>
                </select>
              ) : (
                <span className="text-slate-700 dark:text-slate-200">{s.temp}</span>
              )}
              <span className="ml-auto text-slate-500">{s.side}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-3 text-xs dark:border-amber-800 dark:bg-amber-950/30">
        <p className="font-semibold text-amber-900 dark:text-amber-300">Alert: Seat #2 says “My soup arrived lukewarm!” — check all 4 LAST recovery steps:</p>
        <div className="mt-2 flex flex-wrap gap-3">
          {([
            ['listen', 'Listen calmly'],
            ['apologize', 'Apologize sincerely'],
            ['solve', 'Solve with hot replacement'],
            ['thank', 'Thank the guest'],
          ] as const).map(([k, label]) => (
            <label key={k} className="flex cursor-pointer items-center gap-1.5 font-medium">
              <input type="checkbox" checked={lastSteps[k]} onChange={(e) => setLastSteps((p) => ({ ...p, [k]: e.target.checked }))} className="h-4 w-4 accent-teal-700" />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold text-slate-900 dark:text-white">
        <span>Subtotal: ${subtotal.toFixed(2)} · CR 10% Service: ${service10.toFixed(2)} · Total: ${total.toFixed(2)}</span>
        <button type="button" disabled={!allLast} onClick={onComplete} className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-teal-700 px-4 font-sans text-xs font-semibold text-white disabled:opacity-40 dark:bg-teal-500 dark:text-slate-950">
          <CheckCircle2 className="h-4 w-4" />
          <span>{allLast ? 'Mark Lab Complete' : 'Complete LAST steps'}</span>
        </button>
      </div>
    </div>
  );
}

// 12th · U2 · 2.3 Call Center Support & Ticket Logger
function SupportTicketLoggerLab({ onComplete }: LabProps) {
  const [verified, setVerified] = useState(false);
  const [holdAsked, setHoldAsked] = useState(false);
  const [transferType, setTransferType] = useState<'warm' | 'cold'>('warm');
  const [ticketId] = useState('TC-408');
  const [issue, setIssue] = useState('Duplicate $95 shuttle charge');

  const ready = verified && holdAsked && transferType === 'warm';
  const script = `Thank you for holding! I have verified your booking and logged ticket ${ticketId} for: ${issue}. I will perform a warm transfer to our billing supervisor and brief them so you do not have to repeat yourself. Is there anything else I may assist you with?`;

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div>
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Interactive Practice Lab · 2.3 Call Centers
        </p>
        <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">
          Call Quality &amp; Escalation Ticket Logger ({ticketId})
        </h2>
      </div>
      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
        Logged Issue Summary
        <input value={issue} onChange={(e) => setIssue(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
      </label>
      <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-700 dark:text-slate-200">
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={verified} onChange={(e) => setVerified(e.target.checked)} className="h-4 w-4 accent-teal-700" /> Caller verified (email + booking ID)</label>
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={holdAsked} onChange={(e) => setHoldAsked(e.target.checked)} className="h-4 w-4 accent-teal-700" /> Asked permission before hold</label>
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={() => setTransferType('warm')} className={`min-h-[40px] flex-1 rounded-xl border px-3 text-xs font-semibold ${transferType === 'warm' ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200' : 'border-stone-200 bg-stone-50 dark:border-slate-700 dark:bg-slate-900'}`}>Warm Transfer (brief supervisor)</button>
        <button type="button" onClick={() => setTransferType('cold')} className={`min-h-[40px] flex-1 rounded-xl border px-3 text-xs font-semibold ${transferType === 'cold' ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200' : 'border-stone-200 bg-stone-50 dark:border-slate-700 dark:bg-slate-900'}`}>Cold Transfer (blind)</button>
      </div>
      {transferType === 'cold' && (
        <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">Avoid cold transfers — they force angry callers to repeat their whole story.</p>
      )}
      <div className="rounded-2xl border border-teal-600/25 bg-teal-50/60 p-4 text-sm dark:border-teal-500/30 dark:bg-teal-950/30">
        <p className="text-slate-800 dark:text-slate-100">“{script}”</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <SpeakButton text={script} id="g12t23-lab" />
          <button type="button" disabled={!ready} onClick={onComplete} className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-slate-950">
            <CheckCircle2 className="h-4 w-4" />
            <span>{ready ? 'Mark Lab Complete' : 'Use Warm Transfer & verify'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// 12th · U3 · 3.1 Life Zone & Species Interpreter
const LIFE_ZONES = [
  { id: 'cloud', name: 'Cloud Forest', elev: '1,200–2,000 m', climate: 'Cool & misty year-round', species: 'Resplendent quetzal, bromeliads, wild avocado trees', pitch: 'This is a misty cloud forest where bromeliads hold rainwater and resplendent quetzals nest inside hollow wild avocado trees.' },
  { id: 'rain', name: 'Tropical Rainforest', elev: '0–800 m', climate: 'Warm & humid with heavy rain', species: 'Three-toed sloth, red-eyed tree frog, keel-billed toucan', pitch: 'Here in our tropical rainforest, sloths are gentle mammals that rest quietly in the tall canopy above colorful tree frogs.' },
  { id: 'dry', name: 'Tropical Dry Forest', elev: '0–500 m', climate: 'Sunny Dec–Apr; green May–Nov', species: 'Howler monkey, guanacaste tree, guaria morada', pitch: 'Guanacaste protects a rare dry forest where trees drop leaves in February to conserve moisture before blooming in May.' },
  { id: 'mangrove', name: 'Coastal Mangrove', elev: 'Sea level', climate: 'Tidal brackish estuaries', species: 'Roseate spoonbill, juvenile fish, mangrove roots', pitch: 'Mangroves are coastal nurseries whose tangled roots filter saltwater and shelter young fish from open-ocean predators.' },
];

function LifeZoneInterpreterLab({ onComplete }: LabProps) {
  const [zoneId, setZoneId] = useState(LIFE_ZONES[0].id);
  const [explored, setExplored] = useState<string[]>([LIFE_ZONES[0].id]);
  const zone = LIFE_ZONES.find((z) => z.id === zoneId) ?? LIFE_ZONES[0];

  const pickZone = (id: string) => {
    setZoneId(id);
    setExplored((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div>
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Interactive Practice Lab · 3.1 Ecosystems &amp; Wildlife
        </p>
        <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">
          Costa Rica Life Zone &amp; Species Interpreter
        </h2>
      </div>
      <div className="flex flex-wrap gap-2">
        {LIFE_ZONES.map((z) => (
          <button key={z.id} type="button" onClick={() => pickZone(z.id)} className={`min-h-[40px] rounded-xl border px-3.5 text-xs font-semibold ${zoneId === z.id ? 'border-teal-700 bg-teal-700 text-white' : 'border-stone-200 bg-stone-50 dark:border-slate-700 dark:bg-slate-900'}`}>
            {z.name}
          </button>
        ))}
      </div>
      <div className="rounded-2xl border border-teal-600/25 bg-teal-50/60 p-4 text-sm dark:border-teal-500/30 dark:bg-teal-950/30">
        <div className="grid gap-1 text-xs text-slate-700 sm:grid-cols-2 dark:text-slate-300">
          <p><strong>Elevation:</strong> {zone.elev}</p>
          <p><strong>Climate:</strong> {zone.climate}</p>
          <p className="sm:col-span-2"><strong>Key Species:</strong> {zone.species}</p>
        </div>
        <p className="mt-3 text-slate-900 dark:text-white">“{zone.pitch}”</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <SpeakButton text={zone.pitch} id={`g12t24-lab-${zone.id}`} />
          <button type="button" disabled={explored.length < 2} onClick={onComplete} className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-slate-950">
            <CheckCircle2 className="h-4 w-4" />
            <span>{explored.length >= 2 ? 'Mark Lab Complete' : `Explore ${2 - explored.length} more zone`}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// 12th · U3 · 3.2 Protected Area Category Advisor
const SINAC_CASES = [
  { id: 'c1', prompt: 'Scientists studying fragile cloud-forest insects with minimal public entry:', answer: 'Biological Reserve', options: ['Biological Reserve', 'City Plaza', 'Wetland'] },
  { id: 'c2', prompt: 'Mass sea-turtle nesting beach (Ostional) needing regulated protection:', answer: 'Wildlife Refuge', options: ['Wildlife Refuge', 'Biological Reserve', 'Banquet Hall'] },
  { id: 'c3', prompt: 'Flat seasonal marsh hosting thousands of migratory herons (Palo Verde):', answer: 'Wetland', options: ['Wetland', 'Marine Reserve', 'Mountain Bike Park'] },
  { id: 'c4', prompt: 'Green strip linking two isolated parks so jaguars can roam safely:', answer: 'Biological Corridor', options: ['Biological Corridor', 'Dry Bag', 'Hotel Lobby'] },
];

function ProtectedAreaAdvisorLab({ onComplete }: LabProps) {
  const [picks, setPicks] = useState<Record<string, string>>({});
  const score = SINAC_CASES.filter((c) => picks[c.id] === c.answer).length;
  const allAnswered = SINAC_CASES.every((c) => Boolean(picks[c.id]));

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div>
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Interactive Practice Lab · 3.2 Protected Areas
        </p>
        <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">
          SINAC Protected Area Category Matcher
        </h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {SINAC_CASES.map((c) => {
          const picked = picks[c.id];
          const ok = picked === c.answer;
          return (
            <div key={c.id} className="rounded-2xl border border-stone-200 bg-stone-50 p-3.5 text-xs dark:border-slate-700 dark:bg-slate-900">
              <p className="font-semibold text-slate-900 dark:text-white">{c.prompt}</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {c.options.map((opt) => (
                  <button key={opt} type="button" onClick={() => setPicks((p) => ({ ...p, [c.id]: opt }))} className={`rounded-lg border px-2.5 py-1.5 font-semibold ${picked === opt ? (opt === c.answer ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-rose-500 bg-rose-500 text-white') : 'border-stone-300 bg-white dark:border-slate-700 dark:bg-slate-800'}`}>
                    {opt}
                  </button>
                ))}
              </div>
              {picked && (
                <p className={`mt-2 flex items-center gap-1 font-semibold ${ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600'}`}>
                  {ok ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                  <span>{ok ? 'Exact SINAC match!' : `Best match: ${c.answer}`}</span>
                </p>
              )}
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-bold text-teal-700 dark:text-teal-400">Score: {score}/{SINAC_CASES.length}</span>
        <button type="button" disabled={!allAnswered} onClick={onComplete} className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white disabled:opacity-40 dark:bg-teal-500 dark:text-slate-950">
          <CheckCircle2 className="h-4 w-4" />
          <span>Mark Lab Complete</span>
        </button>
      </div>
    </div>
  );
}

// 12th · U3 · 3.3 Costa Rican History Timeline Sequencer
const HISTORY_EVENTS = [
  { id: 'h1', year: 'Pre-1500', label: 'Chorotega pottery & Diquís stone spheres' },
  { id: 'h2', year: '1821', label: 'Central American independence from Spain' },
  { id: 'h3', year: '1824', label: 'Peaceful Annexation of Guanacaste (July 25)' },
  { id: 'h4', year: '1850s+', label: 'Golden bean coffee carried by painted oxcarts' },
  { id: 'h5', year: '1948', label: 'Abolition of Costa Rica’s national army' },
  { id: 'h6', year: '1970s', label: 'Lake Arenal dam & Old Tronadora relocation' },
];

const INITIAL_ORDER = ['h5', 'h2', 'h1', 'h6', 'h3', 'h4'];

function HistoryTimelineLab({ onComplete }: LabProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  const pickEvent = (id: string) => {
    if (selected.includes(id)) return;
    setSelected((prev) => [...prev, id]);
    setChecked(false);
  };

  const correctCount = selected.filter((id, idx) => HISTORY_EVENTS[idx]?.id === id).length;
  const fullOrder = selected.length === HISTORY_EVENTS.length;

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Interactive Practice Lab · 3.3 Costa Rican History
          </p>
          <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">
            Click Milestones in Chronological Order (Oldest → Newest)
          </h2>
        </div>
        <button type="button" onClick={() => { setSelected([]); setChecked(false); }} className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-stone-200 px-3 text-xs font-semibold dark:border-slate-700">
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {INITIAL_ORDER.map((id) => {
          const ev = HISTORY_EVENTS.find((x) => x.id === id)!;
          const used = selected.includes(id);
          return (
            <button key={id} type="button" disabled={used} onClick={() => pickEvent(id)} className={`min-h-[40px] rounded-xl border px-3 text-left text-xs font-semibold ${used ? 'border-stone-200 bg-stone-100 text-slate-400 dark:border-slate-800 dark:bg-slate-900/40' : 'border-stone-300 bg-white hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white'}`}>
              {ev.label}
            </button>
          );
        })}
      </div>
      <div className="space-y-1.5 rounded-2xl border border-stone-200 bg-stone-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/50">
        {selected.length === 0 ? (
          <p className="text-slate-500">Click the 6 cards above in historical order to build your tour timeline.</p>
        ) : (
          selected.map((id, idx) => {
            const ev = HISTORY_EVENTS.find((x) => x.id === id)!;
            const right = HISTORY_EVENTS[idx]?.id === id;
            return (
              <div key={id} className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 font-medium ${checked ? (right ? 'bg-emerald-100 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-200' : 'bg-rose-100 text-rose-950 dark:bg-rose-950/50 dark:text-rose-200') : 'bg-white dark:bg-slate-800'}`}>
                <span>{idx + 1}. {ev.label}</span>
                {checked && <span className="font-mono font-bold">{ev.year}</span>}
              </div>
            );
          })
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" disabled={!fullOrder} onClick={() => { setChecked(true); if (correctCount === HISTORY_EVENTS.length) onComplete(); }} className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white disabled:opacity-40 dark:bg-teal-500 dark:text-slate-950">
          <CheckCircle2 className="h-4 w-4" />
          <span>Check Timeline Order</span>
        </button>
        {checked && (
          <span className="font-mono text-xs font-bold text-teal-700 dark:text-teal-400">
            {correctCount}/{HISTORY_EVENTS.length} in exact order!
          </span>
        )}
        {checked && correctCount === HISTORY_EVENTS.length && (
          <SpeakButton
            text="From Chorotega stone spheres to 1821 independence, the 1824 Annexation of Guanacaste, coffee oxcarts, 1948 army abolition, and the 1970s Lake Arenal hydroelectric dam — Costa Rica built a proud legacy of peace and sustainability."
            id="g12t26-lab"
          />
        )}
      </div>
    </div>
  );
}

export function renderGrade12Lab(id: ExtendedSubtopicId, onComplete: () => void) {
  switch (id) {
    case 't18': return <ConciergeDirectoryLab onComplete={onComplete} />;
    case 't19': return <ActivityBoardLab onComplete={onComplete} />;
    case 't20': return <MiceLayoutQuoteLab onComplete={onComplete} />;
    case 't21': return <RoomServiceTicketLab onComplete={onComplete} />;
    case 't22': return <TableOfFourRecoveryLab onComplete={onComplete} />;
    case 't23': return <SupportTicketLoggerLab onComplete={onComplete} />;
    case 't24': return <LifeZoneInterpreterLab onComplete={onComplete} />;
    case 't25': return <ProtectedAreaAdvisorLab onComplete={onComplete} />;
    case 't26': return <HistoryTimelineLab onComplete={onComplete} />;
    default: return null;
  }
}
