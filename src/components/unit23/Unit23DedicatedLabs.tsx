import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  RotateCcw,
  Sparkles,
  Utensils,
  Volume2,
  XCircle,
} from 'lucide-react';
import { UNIT2_MENU_COMPARISON } from '../../data/unit2Data';
import type { ExtendedSubtopicId } from '../../data/unit2SubtopicsData';
import { audioEngine } from '../../utils/audio';

interface LabProps {
  onComplete: () => void;
}

// ── 2.1 Procedures: 7-Step Service Sequence Builder ──────────────────────────
const CORRECT_SEQUENCE = [
  'Sanitize tables & inspect cutlery / napkins before opening',
  'Greet warmly & seat guests with menus',
  'Take order & note any allergy alerts on the order pad',
  'Read back order & inform the chef at the kitchen pass',
  'Carry drinks on a tray & warn if plates are hot',
  'Check back in 2 minutes & offer refills',
  'Wait until all finish, clear plates & present the check folder',
];

export function ServiceSequenceLab({ onComplete }: LabProps) {
  const [steps, setSteps] = useState<string[]>([
    CORRECT_SEQUENCE[2],
    CORRECT_SEQUENCE[0],
    CORRECT_SEQUENCE[4],
    CORRECT_SEQUENCE[1],
    CORRECT_SEQUENCE[5],
    CORRECT_SEQUENCE[3],
    CORRECT_SEQUENCE[6],
  ]);
  const [checked, setChecked] = useState(false);

  const move = (idx: number, delta: number) => {
    const target = idx + delta;
    if (target < 0 || target >= steps.length) return;
    const copy = [...steps];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setSteps(copy);
    setChecked(false);
  };

  const correctCount = steps.filter((s, i) => s === CORRECT_SEQUENCE[i]).length;

  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Hands-On Lab · Sub-Topic 2.1 (10 h)
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
            7-Step Restaurant Service Sequencer
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Use the arrow buttons to place the front-of-house restaurant procedure in exact professional order from pre-opening to checkout.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSteps([...CORRECT_SEQUENCE]);
            setChecked(true);
            onComplete();
          }}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Show Ideal Order</span>
        </button>
      </div>

      <ol className="mt-4 space-y-2">
        {steps.map((step, i) => {
          const isMatch = checked && step === CORRECT_SEQUENCE[i];
          const isWrong = checked && step !== CORRECT_SEQUENCE[i];
          return (
            <li
              key={step}
              className={`flex items-center gap-3 rounded-2xl border p-3 text-sm ${
                isMatch
                  ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40'
                  : isWrong
                    ? 'border-rose-400 bg-rose-50/60 dark:bg-rose-950/30'
                    : 'border-stone-200 bg-stone-50/70 dark:border-slate-800 dark:bg-slate-900/50'
              }`}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900 font-mono text-xs font-bold text-white dark:bg-teal-500 dark:text-slate-950">
                {i + 1}
              </span>
              <span className="flex-1 text-xs font-medium text-slate-800 sm:text-sm dark:text-slate-100">
                {step}
              </span>
              <div className="flex shrink-0 gap-1">
                <button
                  type="button"
                  disabled={i === 0}
                  onClick={() => move(i, -1)}
                  aria-label="Move step up"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white disabled:opacity-30 dark:border-slate-700 dark:bg-slate-900"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={i === steps.length - 1}
                  onClick={() => move(i, 1)}
                  aria-label="Move step down"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white disabled:opacity-30 dark:border-slate-700 dark:bg-slate-900"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            setChecked(true);
            onComplete();
          }}
          className="min-h-[44px] rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
        >
          Check Sequence Order
        </button>
        {checked && (
          <p className="font-mono text-sm font-bold text-teal-700 tabular-nums dark:text-teal-400">
            {correctCount}/{CORRECT_SEQUENCE.length} steps in exact order
          </p>
        )}
      </div>
    </section>
  );
}

// ── 2.2 Foods & Drinks: Dish & Texture Recommender ───────────────────────────
const DISH_PRESETS = [
  { label: 'Light & Fresh', dish: 'Lime-Marinated Fish Ceviche', method: 'marinated in fresh citrus', texture: 'bright, firm, and refreshing', drink: 'passionfruit fresco natural' },
  { label: 'Classic Lunch', dish: 'Casado Lake Breeze (Grilled Tilapia)', method: 'grilled with herbs', texture: 'tender and savory', drink: 'chilled tamarind fresco' },
  { label: 'Vegetarian Crunch', dish: 'Crispy Patacones & Black Beans', method: 'twice-fried green plantains', texture: 'crispy outside and creamy inside', drink: 'mango smoothie' },
  { label: 'Warm & Cozy', dish: 'Sweet Plantains & Warm Gallo Pinto', method: 'slowly caramelized and sautéed', texture: 'soft, savory, and balanced', drink: 'Tilarán chorreado coffee' },
];

export function DishTextureBuilderLab({ onComplete }: LabProps) {
  const [selected, setSelected] = useState(0);
  const [copied, setCopied] = useState(false);
  const preset = DISH_PRESETS[selected];
  const pitch = `I recommend our ${preset.dish}. It is ${preset.method}, so the texture is ${preset.texture}. Pair it with our ${preset.drink} for an authentic Tronadora experience!`;

  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400">
        <Utensils className="h-5 w-5" />
        <p className="text-xs font-semibold tracking-wider uppercase">
          Hands-On Lab · Sub-Topic 2.2 (10 h)
        </p>
      </div>
      <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
        Costa Rican Dish &amp; Texture Recommender
      </h3>
      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
        Choose what your guest is craving to generate a persuasive spoken recommendation describing cooking method, texture, cause/effect, and drink pairing.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {DISH_PRESETS.map((p, i) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setSelected(i)}
            className={`min-h-[42px] rounded-xl border px-4 text-xs font-semibold ${
              selected === i
                ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-2xl border border-dashed border-teal-500/40 bg-teal-50/50 p-4 dark:bg-teal-950/25">
        <p className="text-sm font-medium leading-relaxed text-slate-900 dark:text-white">
          “{pitch}”
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            void audioEngine.playClip({ id: `dish-pitch-${selected}`, label: preset.dish, fallbackText: pitch });
            onComplete();
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-700 px-5 text-xs font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
        >
          <Volume2 className="h-4 w-4" />
          <span>Listen (device voice)</span>
        </button>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard?.writeText(pitch);
            setCopied(true);
            onComplete();
            setTimeout(() => setCopied(false), 1600);
          }}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-4 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
          <span>{copied ? 'Copied' : 'Copy script'}</span>
        </button>
      </div>
    </section>
  );
}

// ── 2.3 Types of Menus: Recommender & Costa Rican Billing Calculator ─────────
export function MenuComparisonBillingLab({ onComplete }: LabProps) {
  const [groupType, setGroupType] = useState<'solo' | 'tour' | 'family' | 'foodie'>('tour');
  const [subtotal, setSubtotal] = useState(18);
  const [guests, setGuests] = useState(4);

  const recMap = {
    solo: { format: 'À la carte', why: 'Flexible individual pricing lets solo guests pick exact starters, mains, and sides.' },
    tour: { format: 'Table d’hôte (Set Menu)', why: 'Fast kitchen turnaround and one predictable bundled price for groups on a schedule.' },
    family: { format: 'Buffet + Kids Menu', why: 'Wide variety and mild smaller portions make Sunday lunches stress-free for families.' },
    foodie: { format: 'Tasting Menu', why: 'Small chef-curated courses showcase local Arenal flavors and coffee pairings.' },
  };

  const base = subtotal * Math.max(1, guests);
  const svc = base * 0.1;
  const iva = base * 0.13;
  const grand = base + svc + iva;

  return (
    <div className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Menu Format Matcher
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
            Who Is Visiting Today?
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {(
              [
                ['solo', 'Solo Traveler'],
                ['tour', 'Tour Bus (1 h)'],
                ['family', 'Sunday Family'],
                ['foodie', 'Gastronomy Guest'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setGroupType(id);
                  onComplete();
                }}
                className={`min-h-[42px] rounded-xl border px-3 text-xs font-semibold ${
                  groupType === id
                    ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                    : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="mt-4 rounded-2xl border border-teal-500/30 bg-teal-50/50 p-4 dark:bg-teal-950/25">
            <p className="text-xs font-semibold text-teal-800 uppercase dark:text-teal-300">
              Best Fit: {recMap[groupType].format}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
              {recMap[groupType].why}
            </p>
          </div>
        </section>

        <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Costa Rican Check Calculator
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Price / Guest ($)
              <input
                type="number"
                min={1}
                value={subtotal}
                onChange={(e) => setSubtotal(Math.max(1, Number(e.target.value) || 0))}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 font-mono text-sm tabular-nums dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Guests
              <input
                type="number"
                min={1}
                value={guests}
                onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 font-mono text-sm tabular-nums dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </label>
          </div>
          <dl className="mt-4 space-y-1.5 rounded-2xl border border-stone-200 bg-stone-50 p-3.5 text-xs tabular-nums dark:border-slate-800 dark:bg-slate-900">
            <div className="flex justify-between"><span>Subtotal</span><span className="font-mono">${base.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Service charge (10%)</span><span className="font-mono">${svc.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>IVA tax (13%)</span><span className="font-mono">${iva.toFixed(2)}</span></div>
            <div className="flex justify-between border-t border-stone-200 pt-1.5 text-sm font-bold dark:border-slate-700">
              <span>Total</span>
              <span className="font-mono text-teal-700 dark:text-teal-400">${grand.toFixed(2)}</span>
            </div>
          </dl>
        </section>
      </div>

      <section className="overflow-x-auto rounded-3xl border border-stone-200 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <table className="w-full min-w-[560px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-stone-200 text-[11px] font-semibold text-slate-500 uppercase dark:border-slate-800">
              <th className="py-2 pr-4">Format</th>
              <th className="py-2 pr-4">Pricing</th>
              <th className="py-2 pr-4">Best For</th>
              <th className="py-2">Key Feature</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 dark:divide-slate-800">
            {UNIT2_MENU_COMPARISON.map((row) => (
              <tr key={row.format}>
                <td className="py-2.5 pr-4 font-semibold text-slate-900 dark:text-white">{row.format}</td>
                <td className="py-2.5 pr-4 text-teal-700 dark:text-teal-400">{row.pricing}</td>
                <td className="py-2.5 pr-4 text-slate-700 dark:text-slate-300">{row.bestFor}</td>
                <td className="py-2.5 text-slate-600 dark:text-slate-300">{row.keyFeature}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

// ── 3.1 Conferences: Event Run-of-Show & AV Readiness ────────────────────────
export function ConferenceSetupLab({ onComplete }: LabProps) {
  const [eventName, setEventName] = useState('Lake Arenal Eco-Tourism Seminar');
  const [venue, setVenue] = useState('Main Open-Air Pavilion');
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const avList = [
    'Alphabetized name badges at registration desk',
    'Projector + backup HDMI cable tested 45 min early',
    'Wireless microphone batteries charged + spare ready',
    'Vegetarian & gluten-free coffee break snacks labeled',
    'Directional signs & feedback forms ready',
  ];
  const readyCount = avList.filter((a) => checks[a]).length;
  const announcement = `Good morning and welcome to the ${eventName} at our ${venue}! Registration closes at 8:55 a.m., our keynote speaker starts promptly at 9:00 a.m., and coffee break will be served at 10:30 on the terrace with local Tilarán coffee. Please complete the short feedback form before leaving!`;

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          Hands-On Lab · Sub-Topic 3.1 (10 h)
        </p>
        <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
          Conference Readiness Checklist ({readyCount}/{avList.length})
        </h3>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <input
            type="text"
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
            className="min-h-[40px] rounded-xl border border-stone-300 bg-stone-50 px-3 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            placeholder="Event Name"
          />
          <input
            type="text"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            className="min-h-[40px] rounded-xl border border-stone-300 bg-stone-50 px-3 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            placeholder="Venue"
          />
        </div>
        <div className="mt-3 space-y-2">
          {avList.map((item) => {
            const ok = Boolean(checks[item]);
            return (
              <label
                key={item}
                className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-xs font-medium ${
                  ok
                    ? 'border-emerald-400 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/30'
                    : 'border-stone-200 bg-stone-50 dark:border-slate-800 dark:bg-slate-900/40'
                }`}
              >
                <input
                  type="checkbox"
                  checked={ok}
                  onChange={() => {
                    setChecks((p) => ({ ...p, [item]: !p[item] }));
                    onComplete();
                  }}
                  className="h-4 w-4 accent-teal-700"
                />
                <span>{item}</span>
              </label>
            );
          })}
        </div>
      </section>

      <aside className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div>
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Live Coordinator Announcement
          </p>
          <p className="mt-3 rounded-2xl border border-dashed border-teal-500/40 bg-teal-50/50 p-4 text-sm leading-relaxed text-slate-800 dark:bg-teal-950/25 dark:text-slate-200">
            “{announcement}”
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            void audioEngine.playClip({ id: 'conf-announce', label: 'Seminar Welcome', fallbackText: announcement });
            onComplete();
          }}
          className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 text-xs font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
        >
          <Volume2 className="h-4 w-4" />
          <span>Play Announcement (device voice)</span>
        </button>
      </aside>
    </div>
  );
}

// ── 3.2 New Tourism: Sustainable Itinerary Matcher ───────────────────────────
export function TourismMatcherLab({ onComplete }: LabProps) {
  const [tags, setTags] = useState<string[]>(['Nature', 'Local Food']);
  const toggle = (t: string) => {
    setTags((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));
    onComplete();
  };

  const suggestions = useMemo(() => {
    const out: string[] = [];
    if (tags.includes('Nature')) out.push('Dawn Birdwatching Ecotourism walk around Lake Arenal');
    if (tags.includes('Local Food')) out.push('Family Coffee Farm Agrotourism + Casado lunch');
    if (tags.includes('Relaxation')) out.push('Wellness Tourism hot springs & sunset yoga');
    if (tags.includes('Culture')) out.push('Cultural Tourism oxcart studio & marimba dance');
    if (tags.includes('Accessible')) out.push('Step-free paved garden paths & seated coffee tasting');
    if (tags.includes('Adventure')) out.push('Calm Lake Arenal kayaking & hanging bridges');
    return out.length ? out : ['Select at least one traveler interest above to generate a custom itinerary.'];
  }, [tags]);

  const pitch = `Unlike mass tourism resorts, our small-group Tronadora plan combines: ${suggestions.join(' · ')}. Every visit supports local families directly!`;

  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400">
        <Compass className="h-5 w-5" />
        <p className="text-xs font-semibold tracking-wider uppercase">
          Hands-On Lab · Sub-Topic 3.2 (10 h)
        </p>
      </div>
      <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
        Rural Tourism Itinerary Matcher
      </h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {['Nature', 'Local Food', 'Relaxation', 'Culture', 'Accessible', 'Adventure'].map((t) => {
          const active = tags.includes(t);
          return (
            <button
              key={t}
              type="button"
              onClick={() => toggle(t)}
              className={`min-h-[40px] rounded-xl border px-3.5 text-xs font-semibold ${
                active
                  ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                  : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {t}
            </button>
          );
        })}
      </div>
      <ul className="mt-4 space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
        {suggestions.map((s) => (
          <li key={s} className="flex items-center gap-2 rounded-xl bg-stone-50 p-2.5 dark:bg-slate-900">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>{s}</span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => {
          void audioEngine.playClip({ id: 'tourism-pitch', label: 'Rural Tourism Pitch', fallbackText: pitch });
          onComplete();
        }}
        className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-700 px-5 text-xs font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
      >
        <Volume2 className="h-4 w-4" />
        <span>Speak Pitch (device voice)</span>
      </button>
    </section>
  );
}

// ── 3.3 Festivals & Fairs: Booth & Tasting Pass Planner ──────────────────────
export function FestivalBoothLab({ onComplete }: LabProps) {
  const [title, setTitle] = useState('Tronadora Gastronomy & Craft Fair');
  const [booth, setBooth] = useState('Booth #4');
  const [passPrice, setPassPrice] = useState(10);
  const [showTime, setShowTime] = useState('4:00 p.m.');
  const [allergensClear, setAllergensClear] = useState(true);

  const welcome = `Welcome to ${booth} at the ${title}! Admission to the art exhibition and live marimba music is completely free. A $${passPrice} tasting pass includes five traditional food samples, and the folk dance begins at ${showTime} on the main stage.${allergensClear ? ' Allergen signs are clearly posted on every dish.' : ''}`;

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400">
          <Sparkles className="h-5 w-5" />
          <p className="text-xs font-semibold tracking-wider uppercase">
            Hands-On Lab · Sub-Topic 3.3 (10 h)
          </p>
        </div>
        <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
          Festival Booth &amp; Tasting Pass Planner
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="text-xs font-semibold sm:col-span-2">
            Event Title
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm font-normal dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
          </label>
          <label className="text-xs font-semibold">
            Booth Number
            <input type="text" value={booth} onChange={(e) => setBooth(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm font-normal dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
          </label>
          <label className="text-xs font-semibold">
            Tasting Pass ($)
            <input type="number" min={1} value={passPrice} onChange={(e) => setPassPrice(Math.max(1, Number(e.target.value) || 1))} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 font-mono text-sm font-normal dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
          </label>
          <label className="text-xs font-semibold sm:col-span-2">
            Folk Dance / Music Time
            <input type="text" value={showTime} onChange={(e) => setShowTime(e.target.value)} className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm font-normal dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold sm:col-span-2">
            <input type="checkbox" checked={allergensClear} onChange={(e) => setAllergensClear(e.target.checked)} className="h-4 w-4 accent-teal-700" />
            <span>Allergen signs clearly posted at every stand</span>
          </label>
        </div>
      </section>

      <aside className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div>
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Visitor Welcome Script
          </p>
          <p className="mt-3 rounded-2xl border border-dashed border-teal-500/40 bg-teal-50/50 p-4 text-sm leading-relaxed text-slate-800 dark:bg-teal-950/25 dark:text-slate-200">
            “{welcome}”
          </p>
          <p className="mt-3 flex items-center gap-1.5 text-xs font-medium">
            {allergensClear ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            ) : (
              <XCircle className="h-4 w-4 text-rose-500" />
            )}
            <span>{allergensClear ? 'Ready for international food safety check' : 'Add allergen signs before opening booth'}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            void audioEngine.playClip({ id: 'festival-welcome', label: 'Festival Booth Greeting', fallbackText: welcome });
            onComplete();
          }}
          className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 text-xs font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
        >
          <Volume2 className="h-4 w-4" />
          <span>Play Greeting (device voice)</span>
        </button>
      </aside>
    </div>
  );
}

export function renderUnit23Lab(id: ExtendedSubtopicId, onComplete: () => void) {
  switch (id) {
    case 't4':
      return <ServiceSequenceLab onComplete={onComplete} />;
    case 't5':
      return <DishTextureBuilderLab onComplete={onComplete} />;
    case 't6':
      return <MenuComparisonBillingLab onComplete={onComplete} />;
    case 't7':
      return <ConferenceSetupLab onComplete={onComplete} />;
    case 't8':
      return <TourismMatcherLab onComplete={onComplete} />;
    case 't9':
      return <FestivalBoothLab onComplete={onComplete} />;
  }
}
