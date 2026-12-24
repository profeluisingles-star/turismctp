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

// 11th · U1 · 1.1 Front Desk Registration & Folio Calculator
function FrontDeskFolioLab({ onComplete }: LabProps) {
  const [guestName, setGuestName] = useState('Ms. Morales');
  const [nights, setNights] = useState(2);
  const [rate, setRate] = useState(95);
  const [dinner, setDinner] = useState(28);
  const [shuttle, setShuttle] = useState(0);
  const [idChecked, setIdChecked] = useState(true);
  const [cardSigned, setCardSigned] = useState(true);

  const subtotal = nights * rate + dinner + shuttle;
  const iva = subtotal * 0.13;
  const total = subtotal + iva;
  const script = `Good morning ${guestName}! Did you enjoy your stay? Your invoice for ${nights} night(s) plus extras totals $${total.toFixed(2)} including 13% IVA. Your receipt is ready and luggage storage is free. Safe travels!`;

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div>
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Interactive Practice Lab · 1.1 Front Desk
        </p>
        <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">
          Check-In Card &amp; Final Folio Builder
        </h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Guest Name
          <input value={guestName} onChange={(e) => setGuestName(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
        </label>
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Nights ($ {rate}/night)
          <div className="mt-1 flex gap-2">
            <input type="number" min={1} max={14} value={nights} onChange={(e) => setNights(Math.max(1, Number(e.target.value) || 1))} className="min-h-[40px] w-20 rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
            <input type="number" min={40} max={400} value={rate} onChange={(e) => setRate(Math.max(40, Number(e.target.value) || 95))} className="min-h-[40px] flex-1 rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
          </div>
        </label>
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Dining Charges ($)
          <input type="number" min={0} value={dinner} onChange={(e) => setDinner(Math.max(0, Number(e.target.value) || 0))} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
        </label>
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Shuttle / Laundry ($)
          <input type="number" min={0} value={shuttle} onChange={(e) => setShuttle(Math.max(0, Number(e.target.value) || 0))} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
        </label>
      </div>

      <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-700 dark:text-slate-200">
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={idChecked} onChange={(e) => setIdChecked(e.target.checked)} className="h-4 w-4 accent-teal-700" /> Passport / ID verified</label>
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={cardSigned} onChange={(e) => setCardSigned(e.target.checked)} className="h-4 w-4 accent-teal-700" /> Registration card signed</label>
      </div>

      <div className="rounded-2xl border border-teal-600/25 bg-teal-50/60 p-4 text-xs dark:border-teal-500/30 dark:bg-teal-950/30">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono font-bold text-slate-900 dark:text-white">
          <span>Subtotal: ${subtotal.toFixed(2)} · IVA (13%): ${iva.toFixed(2)}</span>
          <span className="text-base text-teal-800 dark:text-teal-300">Total Due: ${total.toFixed(2)}</span>
        </div>
        <p className="mt-2.5 text-sm text-slate-800 dark:text-slate-100">“{script}”</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <SpeakButton text={script} id="g11t10-lab" />
          <button
            type="button"
            disabled={!idChecked || !cardSigned}
            onClick={onComplete}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white disabled:opacity-40 dark:bg-white dark:text-slate-950"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Mark Lab Complete</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// 11th · U1 · 1.2 Ticket Counter & Refund Policy Calculator
function TicketCounterLab({ onComplete }: LabProps) {
  const routes = [
    { id: 'tenorio', name: 'Tenorio Volcano Park Pass + Shuttle', oneWay: 22 },
    { id: 'fortuna', name: 'La Fortuna Express Shuttle', oneWay: 20 },
    { id: 'marimba', name: 'Evening Marimba Cultural Show', oneWay: 15 },
  ];
  const [routeId, setRouteId] = useState('tenorio');
  const [roundTrip, setRoundTrip] = useState(true);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(1);
  const [hoursBefore, setHoursBefore] = useState(30);

  const route = routes.find((r) => r.id === routeId) ?? routes[0];
  const unitAdult = roundTrip ? route.oneWay * 2 * 0.9 : route.oneWay;
  const total = adults * unitAdult + children * unitAdult * 0.5;
  const refundStatus = hoursBefore >= 24 ? 'Eligible for FULL REFUND or free reschedule.' : 'Under 24h notice — reschedule fee may apply.';
  const script = `For ${adults} adult(s) and ${children} child(ren) on ${route.name} (${roundTrip ? 'round-trip' : 'one-way'}), your total is $${total.toFixed(2)}. Please save your QR e-ticket offline. Notice ${hoursBefore}h prior: ${refundStatus}`;

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div>
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">Interactive Practice Lab · 1.2 Tickets</p>
        <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">Ticket Quote &amp; 24h Refund Checker</h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Destination / Show
          <select value={routeId} onChange={(e) => setRouteId(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-2.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white">
            {routes.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Trip Type
          <select value={roundTrip ? 'rt' : 'ow'} onChange={(e) => setRoundTrip(e.target.value === 'rt')} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-2.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white">
            <option value="rt">Round-trip (10% savings)</option>
            <option value="ow">One-way only</option>
          </select>
        </label>
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Adults / Children (-50%)
          <div className="mt-1 flex gap-2">
            <input type="number" min={1} max={20} value={adults} onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))} className="min-h-[40px] w-1/2 rounded-xl border border-stone-300 bg-stone-50 px-2.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
            <input type="number" min={0} max={20} value={children} onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))} className="min-h-[40px] w-1/2 rounded-xl border border-stone-300 bg-stone-50 px-2.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
          </div>
        </label>
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Cancellation Notice (hours)
          <input type="number" min={0} max={120} value={hoursBefore} onChange={(e) => setHoursBefore(Math.max(0, Number(e.target.value) || 0))} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
        </label>
      </div>
      <div className="rounded-2xl border border-teal-600/25 bg-teal-50/60 p-4 dark:border-teal-500/30 dark:bg-teal-950/30">
        <p className="font-mono text-sm font-bold text-teal-800 dark:text-teal-300">Estimated Total: ${total.toFixed(2)} · {hoursBefore >= 24 ? 'FULL REFUND OK' : 'LATE CANCEL NOTICE'}</p>
        <p className="mt-2 text-sm text-slate-800 dark:text-slate-100">“{script}”</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <SpeakButton text={script} id="g11t11-lab" />
          <button type="button" onClick={onComplete} className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white dark:bg-white dark:text-slate-950"><CheckCircle2 className="h-4 w-4" /><span>Mark Lab Complete</span></button>
        </div>
      </div>
    </div>
  );
}

// 11th · U2 · 2.1 SINAC Conservation Area Finder
function SinacAreaFinderLab({ onComplete }: LabProps) {
  const areas = [
    { key: 'np', name: 'National Park', example: 'Tenorio Volcano / Arenal Volcano', focus: 'Protects iconic landscapes & welcomes guided eco-tourism.', must: 'You must stay on marked trails and avoid single-use plastic.', should: 'You should buy timed SINAC tickets online and wear closed shoes.' },
    { key: 'wr', name: 'Wildlife Refuge', example: 'Ostional / Caño Negro', focus: 'Safeguards nesting sea turtles, wetlands, and endangered species.', must: 'You must not shine white flashlights near nesting turtles.', should: 'You should hire a certified local guide for quiet observation.' },
    { key: 'br', name: 'Biological Reserve', example: 'Lomas Barbudal / Cabo Blanco', focus: 'Prioritizes scientific research and strict ecosystem protection.', must: 'You must respect strict visitor caps and zero noise rules.', should: 'You should check opening days before driving there.' },
    { key: 'wl', name: 'Ramsar Wetland', example: 'Palo Verde National Park', focus: 'Acts like a natural sponge sheltering thousands of migratory waterbirds.', must: 'You must never throw wrappers into river channels.', should: 'You should bring binoculars and sun protection for boat tours.' },
  ];
  const [selected, setSelected] = useState('np');
  const a = areas.find((x) => x.key === selected) ?? areas[0];
  const spoken = `${a.name}, for example ${a.example}. ${a.focus} ${a.must} ${a.should}`;

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div>
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">Interactive Practice Lab · 2.1 Conservation Areas</p>
        <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">SINAC Protected Area Explorer</h2>
      </div>
      <div className="flex flex-wrap gap-2">
        {areas.map((x) => (
          <button key={x.key} type="button" onClick={() => setSelected(x.key)} className={`min-h-[40px] rounded-xl border px-4 text-xs font-semibold ${selected === x.key ? 'border-teal-700 bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950' : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'}`}>{x.name}</button>
        ))}
      </div>
      <div className="rounded-2xl border border-teal-600/25 bg-teal-50/60 p-4 text-sm text-slate-800 dark:border-teal-500/30 dark:bg-teal-950/30 dark:text-slate-100">
        <p className="text-xs font-bold tracking-wider text-teal-800 uppercase dark:text-teal-300">Example: {a.example}</p>
        <p className="mt-1.5">{a.focus}</p>
        <p className="mt-2"><strong>Rule (Must):</strong> {a.must}</p>
        <p className="mt-1"><strong>Tip (Should):</strong> {a.should}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <SpeakButton text={spoken} id={`g11t12-${a.key}`} />
          <button type="button" onClick={onComplete} className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white dark:bg-white dark:text-slate-950"><CheckCircle2 className="h-4 w-4" /><span>Mark Lab Complete</span></button>
        </div>
      </div>
    </div>
  );
}

// 11th · U2 · 2.2 Beach & Rip-Current Advisor
function BeachSafetyAdvisorLab({ onComplete }: LabProps) {
  const profiles = [
    { id: 'family', label: 'Family with small kids', rec: 'Playa Hermosa (Guanacaste)', reason: 'Sheltered Blue Flag bay with calm waves and natural shade.' },
    { id: 'surf', label: 'Beginner surfer', rec: 'Tamarindo (Pacific)', reason: 'Consistent rolling sandy surf break with licensed lessons.' },
    { id: 'snorkel', label: 'Coral snorkeler', rec: 'Cahuita (Caribbean)', reason: 'Protected living reef next to lush rainforest trails.' },
    { id: 'turtle', label: 'Sea turtle observer', rec: 'Ostional / Tortuguero Refuge', reason: 'Guided night walks using safe soft red-filtered lights.' },
  ];
  const flags: Record<string, { label: string; advice: string; cls: string }> = {
    green: { label: 'Green Flag', advice: 'Generally calm conditions — still watch children closely and stay hydrated.', cls: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200' },
    yellow: { label: 'Yellow Flag', advice: 'Moderate waves/current — swim cautiously and stay within chest depth.', cls: 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200' },
    red: { label: 'Red Flag', advice: 'Strong rip currents! Stay out of deep water. If pulled out, float and swim parallel to shore.', cls: 'bg-rose-100 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200' },
  };
  const [profId, setProfId] = useState('family');
  const [flag, setFlag] = useState('green');
  const p = profiles.find((x) => x.id === profId) ?? profiles[0];
  const f = flags[flag];
  const script = `For a ${p.label.toLowerCase()}, I recommend ${p.rec}. ${p.reason} Under a ${f.label}: ${f.advice}`;

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div>
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">Interactive Practice Lab · 2.2 Beaches</p>
        <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">Beach Match &amp; Warning Flag Advisor</h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Traveler Profile</p>
          <div className="flex flex-wrap gap-2">
            {profiles.map((x) => (
              <button key={x.id} type="button" onClick={() => setProfId(x.id)} className={`min-h-[38px] rounded-xl border px-3 text-xs font-semibold ${profId === x.id ? 'border-teal-700 bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950' : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'}`}>{x.label}</button>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Ocean Warning Flag</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(flags).map(([k, val]) => (
              <button key={k} type="button" onClick={() => setFlag(k)} className={`min-h-[38px] rounded-xl border px-3 text-xs font-semibold ${flag === k ? 'border-slate-900 bg-slate-900 text-white dark:bg-white dark:text-slate-950' : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'}`}>{val.label}</button>
            ))}
          </div>
        </div>
      </div>
      <div className={`rounded-2xl p-4 text-sm ${f.cls}`}>
        <p className="font-bold">Recommended: {p.rec}</p>
        <p className="mt-1">{p.reason}</p>
        <p className="mt-1.5 font-semibold">{f.label}: {f.advice}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <SpeakButton text={script} id="g11t13-lab" />
          <button type="button" onClick={onComplete} className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white dark:bg-white dark:text-slate-950"><CheckCircle2 className="h-4 w-4" /><span>Mark Lab Complete</span></button>
        </div>
      </div>
    </div>
  );
}

// 11th · U2 · 2.3 Group Departure & Headcount Checklist
function GroupDepartureLab({ onComplete }: LabProps) {
  const [manifestTotal] = useState(12);
  const [boarded, setBoarded] = useState(10);
  const [waiversOk, setWaiversOk] = useState(true);
  const [radioOk, setRadioOk] = useState(true);
  const [lightning, setLightning] = useState(false);

  const ready = boarded === manifestTotal && waiversOk && radioOk && !lightning;
  const msg = lightning
    ? 'Attention everyone: because lightning is nearby, we are pausing boat boarding and switching to our covered coffee-roasting backup tour.'
    : boarded < manifestTotal
      ? `Hold departure! Headcount shows ${boarded} of ${manifestTotal}. Notify the ranger station and call the missing family.`
      : `Good morning everyone! Headcount complete: ${manifestTotal} of ${manifestTotal} guests, waivers signed. Meeting point is the ranger station at 12:00 noon!`;

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div>
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">Interactive Practice Lab · 2.3 Group Operator</p>
        <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">Pre-Departure Headcount &amp; Safety Go/No-Go</h2>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 rounded-2xl border border-stone-200 bg-stone-50 p-2 dark:border-slate-700 dark:bg-slate-900">
          <button type="button" onClick={() => setBoarded((b) => Math.max(0, b - 1))} className="h-9 w-9 rounded-xl bg-white font-bold shadow-xs dark:bg-slate-800 dark:text-white">-</button>
          <span className="px-3 font-mono text-sm font-bold text-slate-900 dark:text-white">{boarded} / {manifestTotal} Guests</span>
          <button type="button" onClick={() => setBoarded((b) => Math.min(manifestTotal, b + 1))} className="h-9 w-9 rounded-xl bg-white font-bold shadow-xs dark:bg-slate-800 dark:text-white">+</button>
        </div>
        <label className="flex items-center gap-2 text-xs font-semibold dark:text-slate-200"><input type="checkbox" checked={waiversOk} onChange={(e) => setWaiversOk(e.target.checked)} className="h-4 w-4 accent-teal-700" /> Waivers signed</label>
        <label className="flex items-center gap-2 text-xs font-semibold dark:text-slate-200"><input type="checkbox" checked={radioOk} onChange={(e) => setRadioOk(e.target.checked)} className="h-4 w-4 accent-teal-700" /> Two-way radio charged</label>
        <label className="flex items-center gap-2 text-xs font-semibold text-rose-700 dark:text-rose-300"><input type="checkbox" checked={lightning} onChange={(e) => setLightning(e.target.checked)} className="h-4 w-4 accent-rose-600" /> Lightning alert</label>
      </div>
      <div className={`rounded-2xl border p-4 text-sm ${ready ? 'border-emerald-500/40 bg-emerald-50/70 text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-100' : 'border-amber-500/40 bg-amber-50/70 text-amber-950 dark:bg-amber-950/30 dark:text-amber-100'}`}>
        <p className="font-bold uppercase tracking-wider text-xs">{ready ? 'CLEARED TO DEPART' : 'HOLD / BACKUP PLAN REQUIRED'}</p>
        <p className="mt-1.5">“{msg}”</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <SpeakButton text={msg} id="g11t14-lab" />
          <button type="button" onClick={onComplete} className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white dark:bg-white dark:text-slate-950"><CheckCircle2 className="h-4 w-4" /><span>Mark Lab Complete</span></button>
        </div>
      </div>
    </div>
  );
}

// 11th · U3 · 3.1 Eco-Lodge Waste Sorter
function WasteSorterLab({ onComplete }: LabProps) {
  const items = [
    { id: 'can', label: 'Clean aluminum can', target: 'Recycle' },
    { id: 'peel', label: 'Banana peel & coffee grounds', target: 'Compost' },
    { id: 'pizza', label: 'Greasy pizza box', target: 'General Waste' },
    { id: 'straw', label: 'Single-use plastic straw', target: 'Ban / Eliminate' },
    { id: 'mag', label: 'Dry clean magazine', target: 'Recycle' },
    { id: 'bleach', label: 'Harsh industrial bleach', target: 'Ban / Eliminate' },
  ] as const;
  const bins = ['Recycle', 'Compost', 'General Waste', 'Ban / Eliminate'] as const;
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const score = items.filter((i) => answers[i.id] === i.target).length;

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">Interactive Practice Lab · 3.1 Pollution Prevention</p>
          <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">Eco-Lodge Waste Sorter</h2>
        </div>
        <button type="button" onClick={() => setAnswers({})} className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-stone-300 bg-stone-50 px-3 text-xs font-semibold dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"><RotateCcw className="h-3.5 w-3.5" /> Reset</button>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {items.map((item) => {
          const picked = answers[item.id];
          const ok = picked === item.target;
          return (
            <div key={item.id} className="rounded-2xl border border-stone-200 bg-stone-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/40">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.label}</p>
                {picked && (ok ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <XCircle className="h-4 w-4 text-rose-600" />)}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {bins.map((b) => (
                  <button key={b} type="button" onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: b }))} className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${picked === b ? (ok ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-rose-600 bg-rose-600 text-white') : 'border-stone-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'}`}>{b}</button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-sm font-bold text-teal-800 dark:text-teal-300">Score: {score} / {items.length}</p>
        <button type="button" onClick={onComplete} className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white dark:bg-teal-500 dark:text-slate-950"><CheckCircle2 className="h-4 w-4" /><span>Mark Lab Complete</span></button>
      </div>
    </div>
  );
}

// 11th · U3 · 3.2 Sustainability Seals & Treaty Matcher
function AgreementMatcherLab({ onComplete }: LabProps) {
  const cases = [
    { id: 'c1', prompt: 'Tourist wants to buy a wild sea turtle shell keychain.', answer: 'CITES' },
    { id: 'c2', prompt: 'Hotel wants verified ICT sustainability audit.', answer: 'CST' },
    { id: 'c3', prompt: 'Community beach tests clean water & zero litter.', answer: 'Bandera Azul' },
    { id: 'c4', prompt: 'Migratory bird wetland (like Palo Verde) protection.', answer: 'Ramsar' },
    { id: 'c5', prompt: 'Countries lowering carbon emissions to slow warming.', answer: 'Paris Agreement' },
  ];
  const opts = ['CST', 'Bandera Azul', 'CITES', 'Ramsar', 'Paris Agreement'];
  const [picks, setPicks] = useState<Record<string, string>>({});
  const score = cases.filter((c) => picks[c.id] === c.answer).length;

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div>
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">Interactive Practice Lab · 3.2 Agreements</p>
        <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">Match the Scenario to the Right Seal or Treaty</h2>
      </div>
      <div className="space-y-3">
        {cases.map((c) => {
          const picked = picks[c.id];
          const ok = picked === c.answer;
          return (
            <div key={c.id} className="rounded-2xl border border-stone-200 bg-stone-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/40">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{c.prompt}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {opts.map((o) => (
                  <button key={o} type="button" onClick={() => setPicks((prev) => ({ ...prev, [c.id]: o }))} className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${picked === o ? (ok ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-rose-600 bg-rose-600 text-white') : 'border-stone-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'}`}>{o}</button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-sm font-bold text-teal-800 dark:text-teal-300">Matched: {score} / {cases.length}</p>
        <button type="button" onClick={onComplete} className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white dark:bg-teal-500 dark:text-slate-950"><CheckCircle2 className="h-4 w-4" /><span>Mark Lab Complete</span></button>
      </div>
    </div>
  );
}

// 11th · U4 · 4.1 Emergency Response & Hazard Drill
function EmergencyDrillLab({ onComplete }: LabProps) {
  const drills = [
    { key: 'fire', title: 'Fire Alarm', steps: ['Stay calm and alert guests immediately.', 'Leave luggage behind.', 'Do NOT use the elevator — take the stairs.', 'Walk to the front lawn assembly point and run a headcount.', 'Call 911 and wait for firefighters.'], line: 'Attention guests: leave bags behind, do not use the elevator, and walk calmly down the stairs to our front lawn assembly point.' },
    { key: 'quake', title: 'Earthquake', steps: ['Step away from glass windows and shelves.', 'Drop, cover under a sturdy table, and hold on.', 'Wait until shaking completely stops.', 'Check for injuries with the first-aid kit.', 'Evacuate calmly to the outdoor assembly point.'], line: 'Stay calm! Step away from glass, drop under a sturdy table, cover your head, and hold on until the shaking stops.' },
    { key: 'spill', title: 'Wet Floor Spill', steps: ['Place the yellow wet floor sign right away.', 'Warn approaching guests politely.', 'Put on protective gloves.', 'Mop and dry the floor within two minutes.', 'Apologize politely if a guest was startled.'], line: 'Excuse me, please watch your step — water spilled near the door. I am placing the wet floor sign and drying it right away.' },
    { key: 'exit', title: 'Blocked Exit', steps: ['Stop delivery activity politely.', 'Move boxes/luggage completely clear of the doorway.', 'Verify exit unlocks easily from inside.', 'Check green exit sign is lit.', 'Note the hazard in your safety log.'], line: 'Emergency exits must remain unlocked and clear at all times. Let us move these boxes straight to storage.' },
  ];
  const [key, setKey] = useState('fire');
  const d = drills.find((x) => x.key === key) ?? drills[0];

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div>
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">Interactive Practice Lab · 4.1 Safety at Work</p>
        <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">Emergency &amp; Hazard Action Drill</h2>
      </div>
      <div className="flex flex-wrap gap-2">
        {drills.map((x) => (
          <button key={x.key} type="button" onClick={() => setKey(x.key)} className={`min-h-[40px] rounded-xl border px-4 text-xs font-semibold ${key === x.key ? 'border-rose-600 bg-rose-600 text-white' : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'}`}>{x.title}</button>
        ))}
      </div>
      <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4 dark:border-rose-900/50 dark:bg-rose-950/20">
        <ol className="list-decimal space-y-1.5 pl-5 text-sm text-slate-800 dark:text-slate-100">
          {d.steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
        <p className="mt-3 rounded-xl bg-white p-3 text-sm font-semibold text-slate-900 dark:bg-slate-900 dark:text-white">
          Spoken Announcement: “{d.line}”
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <SpeakButton text={d.line} id={`g11t17-${d.key}`} />
          <button type="button" onClick={onComplete} className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white dark:bg-white dark:text-slate-950"><CheckCircle2 className="h-4 w-4" /><span>Mark Lab Complete</span></button>
        </div>
      </div>
    </div>
  );
}

export function renderGrade11Lab(id: ExtendedSubtopicId, onComplete: () => void) {
  switch (id) {
    case 't10': return <FrontDeskFolioLab onComplete={onComplete} />;
    case 't11': return <TicketCounterLab onComplete={onComplete} />;
    case 't12': return <SinacAreaFinderLab onComplete={onComplete} />;
    case 't13': return <BeachSafetyAdvisorLab onComplete={onComplete} />;
    case 't14': return <GroupDepartureLab onComplete={onComplete} />;
    case 't15': return <WasteSorterLab onComplete={onComplete} />;
    case 't16': return <AgreementMatcherLab onComplete={onComplete} />;
    case 't17': return <EmergencyDrillLab onComplete={onComplete} />;
    default: return null;
  }
}
