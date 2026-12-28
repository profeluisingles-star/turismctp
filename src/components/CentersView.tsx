import { useMemo, useState } from 'react';
import {
  BookMarked,
  Download,
  ExternalLink,
  Headphones,
  MessageSquare,
  Utensils,
  Gamepad2,
  Leaf,
  Search,
  ShieldAlert,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { VOCABULARY } from '../data/content';
import { BIBLIOGRAPHIC_MATRIX } from '../data/curriculum';
import { GRADE11_SUBTOPICS } from '../data/grade11SubtopicsU34';
import { GRADE11_UNITS } from '../data/grade11UnitsData';
import { GRADE12_SUBTOPICS } from '../data/grade12SubtopicsU3';
import { GRADE12_UNITS } from '../data/grade12UnitsData';
import { UNIT1_SUBTOPICS } from '../data/unit1SubtopicsData';
import { UNIT2_VOCAB } from '../data/unit2Data';
import { UNIT2_SUBTOPICS } from '../data/unit2SubtopicsData';
import { UNIT3_GRADE10 } from '../data/unit3Grade10Data';
import { UNIT3_SUBTOPICS } from '../data/unit3SubtopicsData';
import { audioEngine } from '../utils/audio';
import { downloadCsv } from '../utils/teacherStore';
import { TourismToolkitSection } from './TourismToolkitSection';

interface GlossaryRow {
  id: string;
  en: string;
  es: string;
  grade: '10th' | '11th' | '12th';
  unitLabel: string;
  audioUrl?: string;
}

const ALL_GLOSSARY: GlossaryRow[] = [
  ...VOCABULARY.map((v) => ({
    id: `g10u1-${v.id}`,
    en: v.en,
    es: v.es,
    grade: '10th' as const,
    unitLabel: 'U1 · Reservations',
    audioUrl: v.audioUrl,
  })),
  ...UNIT2_VOCAB.map((v) => ({
    id: `g10u2-${v.id}`,
    en: v.en,
    es: v.es,
    grade: '10th' as const,
    unitLabel: 'U2 · Foods & Drinks',
  })),
  ...UNIT3_GRADE10.vocab.map((v) => ({
    id: `g10u3-${v.id}`,
    en: v.en,
    es: v.es,
    grade: '10th' as const,
    unitLabel: 'U3 · Special Events',
  })),
  ...Object.values(GRADE11_UNITS).flatMap((u) =>
    u.vocab.map((v) => ({
      id: `${u.unitId}-${v.id}`,
      en: v.en,
      es: v.es,
      grade: '11th' as const,
      unitLabel: `U${u.unitNumber} · ${u.title}`,
    }))
  ),
  ...Object.values(UNIT1_SUBTOPICS).flatMap((sub) =>
    sub.vocab.map((v) => ({
      id: `sub-${sub.id}-${v.id}`,
      en: v.en,
      es: v.es,
      grade: '10th' as const,
      unitLabel: `Topic 1.${sub.number} · ${sub.shortTitle}`,
    }))
  ),
  ...Object.values(UNIT2_SUBTOPICS).flatMap((sub) =>
    sub.vocab.map((v) => ({
      id: `sub-${sub.id}-${v.id}`,
      en: v.en,
      es: v.es,
      grade: '10th' as const,
      unitLabel: `Topic ${sub.number} · ${sub.shortTitle}`,
    }))
  ),
  ...Object.values(UNIT3_SUBTOPICS).flatMap((sub) =>
    sub.vocab.map((v) => ({
      id: `sub-${sub.id}-${v.id}`,
      en: v.en,
      es: v.es,
      grade: '10th' as const,
      unitLabel: `Topic ${sub.number} · ${sub.shortTitle}`,
    }))
  ),
  ...Object.values(GRADE11_SUBTOPICS).flatMap((sub) =>
    sub.vocab.map((v) => ({
      id: `sub-${sub.id}-${v.id}`,
      en: v.en,
      es: v.es,
      grade: '11th' as const,
      unitLabel: `Topic ${sub.number} · ${sub.shortTitle}`,
    }))
  ),
  ...Object.values(GRADE12_SUBTOPICS).flatMap((sub) =>
    sub.vocab.map((v) => ({
      id: `sub-${sub.id}-${v.id}`,
      en: v.en,
      es: v.es,
      grade: '12th' as const,
      unitLabel: `Topic ${sub.number} · ${sub.shortTitle}`,
    }))
  ),
  ...Object.values(GRADE12_UNITS).flatMap((u) =>
    u.vocab.map((v) => ({
      id: `${u.unitId}-${v.id}`,
      en: v.en,
      es: v.es,
      grade: '12th' as const,
      unitLabel: `U${u.unitNumber} · ${u.title}`,
    }))
  ),
];

interface CentersViewProps {
  onLaunchUnit1Tab: (tab: 'Vocabulary' | 'Memory' | 'Language' | 'Dialogues' | 'Spelling' | 'Quiz' | 'Simulation' | 'Writing') => void;
  onLaunchUnit2: () => void;
  onOpenUnit: (unitId: string) => void;
}

export function CentersView({ onLaunchUnit1Tab, onLaunchUnit2, onOpenUnit }: CentersViewProps) {
  const [gradeFilter, setGradeFilter] = useState<'All' | '10th' | '11th' | '12th'>('All');
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryGrade, setGlossaryGrade] = useState<'All' | '10th' | '11th' | '12th'>('All');

  const glossaryResults = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return ALL_GLOSSARY.filter((item) => {
      if (glossaryGrade !== 'All' && item.grade !== glossaryGrade) return false;
      if (!q) return true;
      return (
        item.en.toLowerCase().includes(q) ||
        item.es.toLowerCase().includes(q) ||
        item.unitLabel.toLowerCase().includes(q)
      );
    }).slice(0, 18);
  }, [glossaryQuery, glossaryGrade]);

  const filteredMatrix = useMemo(
    () =>
      gradeFilter === 'All'
        ? BIBLIOGRAPHIC_MATRIX
        : BIBLIOGRAPHIC_MATRIX.filter((b) => b.grade === 'All' || b.grade === gradeFilter),
    [gradeFilter]
  );

  const exportMatrix = () => {
    downloadCsv(
      'tourism-english-bibliographic-matrix.csv',
      ['Grade', 'Unit', 'Topic', 'Title', 'Author/Org', 'Pages/Section', 'URL', 'Skills', 'License', 'Status'],
      filteredMatrix.map((b) => [
        b.grade,
        b.unit,
        b.topic,
        b.title,
        b.authorOrOrg,
        b.pagesOrSection,
        b.url,
        b.skills,
        b.licenseNote,
        b.verifiedStatus,
      ])
    );
  };

  const centers = [
    { title: 'Vocabulary Center', desc: 'Illustrated flashcards across all 10 units & 3 grades.', icon: BookMarked, action: () => onLaunchUnit1Tab('Vocabulary') },
    { title: 'Listening Center', desc: '85 Unit 1 studio MP3 clips + role-play dialogues.', icon: Headphones, action: () => onLaunchUnit1Tab('Dialogues') },
    { title: 'Speaking & Spelling', desc: 'Audio surname dictation & polite call scripts.', icon: MessageSquare, action: () => onLaunchUnit1Tab('Spelling') },
    { title: 'Game Zone (Memory)', desc: 'EN ↔ ES Memory Match inside every single unit.', icon: Gamepad2, action: () => onLaunchUnit1Tab('Memory') },
    { title: 'Gastronomy Lab (10th U2)', desc: 'Fogón Tronadora menu & Costa Rican tax billing.', icon: Utensils, action: onLaunchUnit2 },
    { title: 'Events & Eco-Fairs (10th U3)', desc: 'Conferences, rural tourism & cultural festivals.', icon: Sparkles, action: () => onOpenUnit('g10-u3') },
    { title: 'Front Desk & Safety (11th)', desc: 'Check-in, SINAC beaches, eco-rules & emergencies.', icon: ShieldAlert, action: () => onOpenUnit('g11-u1') },
    { title: 'Call Center & Biodiversity (12th)', desc: 'Order taking, MICE events & CR heritage.', icon: Leaf, action: () => onOpenUnit('g12-u3') },
  ];

  return (
    <div className="space-y-8">
      {/* Learning Centers */}
      <section className="space-y-4">
        <div>
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Cross-Unit Practice Hubs
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Skill Centers & Multimedia Library
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Jump directly into interactive labs across all 10 units (10th, 11th & 12th Grade), or browse verified external ESL tourism sources below.
          </p>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {centers.map((c) => {
            const Icon = c.icon;
            return (
              <button
                key={c.title}
                type="button"
                onClick={c.action}
                className="flex min-h-[126px] flex-col items-start justify-between rounded-2xl border border-stone-200 bg-white p-4 text-left shadow-xs transition hover:border-teal-600 active:scale-[0.99] dark:border-emerald-950/70 dark:bg-[#111C1A]"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700/10 text-teal-800 dark:bg-teal-400/15 dark:text-teal-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    {c.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">{c.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Global Bilingual Hospitality Glossary (All 10 Units) */}
      <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-7 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              All 3 Grades · {ALL_GLOSSARY.length} Indexed Terms
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-white">
              Global Hospitality Glossary Search
            </h2>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
              Search any English or Spanish tourism term across all 10 units and listen instantly.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['All', '10th', '11th', '12th'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGlossaryGrade(g)}
                className={`min-h-[36px] rounded-lg border px-3 text-xs font-semibold ${
                  glossaryGrade === g
                    ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                    : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-4">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={glossaryQuery}
            onChange={(e) => setGlossaryQuery(e.target.value)}
            placeholder="Search e.g. casado, concierge, rip current, invoice, quetzal…"
            className="min-h-[44px] w-full rounded-xl border border-stone-300 bg-stone-50 pr-4 pl-10 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {glossaryResults.map((row) => (
            <div
              key={row.id}
              className="flex items-center justify-between gap-2 rounded-2xl border border-stone-200/80 bg-stone-50/60 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/40"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{row.en}</p>
                <p className="truncate text-xs text-teal-700 dark:text-teal-400">{row.es}</p>
                <p className="truncate text-[10px] text-slate-500 dark:text-slate-400">
                  {row.grade} · {row.unitLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  void audioEngine.playClip({
                    id: row.id,
                    url: row.audioUrl,
                    label: row.en,
                    fallbackText: row.en,
                  })
                }
                aria-label={`Listen to ${row.en}`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-700/10 text-teal-800 hover:bg-teal-700/20 dark:bg-teal-400/15 dark:text-teal-300"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        {!glossaryQuery.trim() && (
          <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
            Showing first 18 terms. Type any keyword above to filter all {ALL_GLOSSARY.length} glossary entries.
          </p>
        )}
      </section>

      {/* Complementary Tourism English Toolkit */}
      <TourismToolkitSection />

      {/* Verified Bibliographic Matrix */}
      <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-7 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              Verified Sources · Copyright-Respectful Links
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-white">
              Bibliographic Matrix & Open Resources
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Every web link below was verified directly. Original PDF coursebooks are cited from the attached Topic 1 lesson for local viewing only.
            </p>
          </div>
          <button
            type="button"
            onClick={exportMatrix}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {(['All', '10th', '11th', '12th'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGradeFilter(g)}
              className={`min-h-[38px] rounded-lg border px-3 text-xs font-semibold ${
                gradeFilter === g
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                  : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {g === 'All' ? 'All grades' : `${g} Grade`}
            </button>
          ))}
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-xs">
            <thead>
              <tr className="border-b border-stone-200 text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400">
                <th className="py-2.5 pr-3 font-semibold">Resource & Author</th>
                <th className="py-2.5 pr-3 font-semibold">Grade / Unit</th>
                <th className="py-2.5 pr-3 font-semibold">Section / Skills</th>
                <th className="py-2.5 pr-3 font-semibold">Status</th>
                <th className="py-2.5 font-semibold">Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-slate-800/80">
              {filteredMatrix.map((b) => (
                <tr key={b.id} className="align-top">
                  <td className="py-3 pr-3">
                    <p className="font-semibold text-slate-900 dark:text-white">{b.title}</p>
                    <p className="text-slate-500 dark:text-slate-400">{b.authorOrOrg}</p>
                  </td>
                  <td className="py-3 pr-3 text-slate-700 dark:text-slate-300">
                    <p className="font-medium">{b.grade}</p>
                    <p className="text-slate-500 dark:text-slate-400">{b.unit}</p>
                  </td>
                  <td className="py-3 pr-3 text-slate-700 dark:text-slate-300">
                    <p>{b.pagesOrSection}</p>
                    <p className="text-slate-500 dark:text-slate-400">{b.skills}</p>
                  </td>
                  <td className="py-3 pr-3 text-slate-600 dark:text-slate-300">
                    {b.verifiedStatus}
                  </td>
                  <td className="py-3">
                    {b.url ? (
                      <a
                        href={b.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline dark:text-teal-400"
                      >
                        <span>Visit</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-slate-400">Local PDF</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
