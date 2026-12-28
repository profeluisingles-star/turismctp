import { useState } from 'react';
import { BookOpen, MessageSquare, Mic, Printer, Sparkles, Volume2 } from 'lucide-react';
import {
  COSTA_RICA_QUICK_FACTS,
  GRAMMAR_CHEAT_SHEET,
  PRONUNCIATION_TRAPS,
  ROLEPLAY_CUE_CARDS,
  TOURISM_PHRASEBOOK,
} from '../data/complementaryResources';
import { audioEngine } from '../utils/audio';

type ToolkitTab = 'phrasebook' | 'pronunciation' | 'roleplay' | 'grammar' | 'facts';

export function TourismToolkitSection() {
  const [tab, setTab] = useState<ToolkitTab>('phrasebook');
  const [phraseCat, setPhraseCat] = useState<string>('All');
  const [rpGrade, setRpGrade] = useState<'All' | '10th' | '11th' | '12th'>('All');

  const categories = ['All', 'Front Desk', 'Restaurant', 'Phone & Email', 'Tours & Wildlife', 'Emergencies', 'Service Recovery'];
  const phrases =
    phraseCat === 'All'
      ? TOURISM_PHRASEBOOK
      : TOURISM_PHRASEBOOK.filter((p) => p.category === phraseCat);

  const cards =
    rpGrade === 'All'
      ? ROLEPLAY_CUE_CARDS
      : ROLEPLAY_CUE_CARDS.filter((c) => c.grade === rpGrade);

  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-7 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Complementary Reference Pack · 10th, 11th &amp; 12th Grade
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-white">
            Tourism English Toolkit &amp; Classroom Extras
          </h2>
          <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
            Practical phrasebook, pronunciation traps, pair-work role-play cards, grammar cheat sheet, and Costa Rica hospitality quick facts.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-3.5 text-xs font-semibold text-slate-800 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          <Printer className="h-4 w-4" />
          <span>Print Toolkit</span>
        </button>
      </div>

      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
        {([
          ['phrasebook', 'Phrasebook (17)', MessageSquare],
          ['pronunciation', 'Pronunciation (12)', Mic],
          ['roleplay', 'Role-Play Cards (10)', Sparkles],
          ['grammar', 'Grammar Sheet', BookOpen],
          ['facts', 'Costa Rica Facts', Sparkles],
        ] as const).map(([key, label, Icon]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold whitespace-nowrap ${
              tab === key
                ? 'border-slate-900 bg-slate-900 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {tab === 'phrasebook' && (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setPhraseCat(cat)}
                className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold ${
                  phraseCat === cat
                    ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                    : 'border-stone-200 bg-stone-50 text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {phrases.map((p, idx) => (
              <article key={`${p.category}-${idx}`} className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/40">
                <div>
                  <p className="text-[10px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">{p.category}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">“{p.en}”</p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{p.es}</p>
                  <p className="mt-1.5 text-[11px] italic text-slate-500 dark:text-slate-400">Tip: {p.tip}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void audioEngine.playClip({ id: `toolkit-pb-${idx}`, label: 'Phrase', fallbackText: p.en })}
                  className="mt-3 inline-flex min-h-[34px] w-fit items-center gap-1.5 rounded-lg bg-teal-700/10 px-3 text-xs font-semibold text-teal-800 hover:bg-teal-700/20 dark:bg-teal-400/15 dark:text-teal-300"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Listen (device voice)</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      )}

      {tab === 'pronunciation' && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PRONUNCIATION_TRAPS.map((item) => (
            <article key={item.word} className="flex items-start justify-between gap-2 rounded-2xl border border-stone-200 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/40">
              <div>
                <p className="font-display text-base font-bold text-slate-900 dark:text-white">{item.word}</p>
                <p className="font-mono text-xs font-semibold text-teal-700 dark:text-teal-400">{item.soundGuide}</p>
                <p className="mt-1 text-[11px] text-rose-700 dark:text-rose-300">{item.tricky}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.meaningEs}</p>
              </div>
              <button
                type="button"
                onClick={() => void audioEngine.playClip({ id: `toolkit-pr-${item.word}`, label: item.word, fallbackText: item.word })}
                aria-label={`Listen to ${item.word}`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-700/10 text-teal-800 dark:bg-teal-400/15 dark:text-teal-300"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>
      )}

      {tab === 'roleplay' && (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(['All', '10th', '11th', '12th'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setRpGrade(g)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  rpGrade === g
                    ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                    : 'border-stone-200 bg-stone-50 text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {g === 'All' ? 'All grades' : `${g} Grade`}
              </button>
            ))}
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {cards.map((c) => (
              <article key={c.id} className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-900/40">
                <p className="font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                  {c.grade} · {c.setting}
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">{c.title}</h3>
                <p className="mt-2 text-slate-700 dark:text-slate-200"><strong>Role A:</strong> {c.roleA}</p>
                <p className="mt-1 text-slate-700 dark:text-slate-200"><strong>Role B:</strong> {c.roleB}</p>
                <p className="mt-2 rounded-lg bg-teal-50 px-2.5 py-1.5 font-semibold text-teal-900 dark:bg-teal-950/40 dark:text-teal-200">
                  Goal: {c.goal}
                </p>
              </article>
            ))}
          </div>
        </div>
      )}

      {tab === 'grammar' && (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-xs">
            <thead>
              <tr className="border-b border-stone-200 text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400">
                <th className="py-2 pr-3 font-semibold">Grade</th>
                <th className="py-2 pr-3 font-semibold">Structure</th>
                <th className="py-2 pr-3 font-semibold">Formula</th>
                <th className="py-2 font-semibold">Tourism Example</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-slate-800">
              {GRAMMAR_CHEAT_SHEET.map((row) => (
                <tr key={row.structure}>
                  <td className="py-2.5 pr-3 font-semibold text-teal-700 dark:text-teal-400">{row.grade}</td>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">{row.structure}</td>
                  <td className="py-2.5 pr-3 font-mono text-[11px] text-slate-600 dark:text-slate-300">{row.formula}</td>
                  <td className="py-2.5 text-slate-700 dark:text-slate-200">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'facts' && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COSTA_RICA_QUICK_FACTS.map((f) => (
            <div key={f.label} className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/40">
              <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">{f.label}</p>
              <p className="mt-1 font-display text-2xl font-bold text-teal-700 dark:text-teal-400">{f.value}</p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{f.note}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
