import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Download,
  Eye,
  EyeOff,
  FileStack,
  FileText,
  Printer,
} from 'lucide-react';
import { INSTITUTION } from '../data/curriculum';
import type { GradeLevel } from '../data/curriculum';
import {
  downloadStudySheetsHtml,
  getStudySheetsForGrade,
} from '../utils/studySheetBuilder';
import type { ExamStudySheet } from '../utils/studySheetBuilder';

interface StudySheetViewProps {
  grade: GradeLevel;
  initialSheetId?: string;
  onChangeGrade: (grade: GradeLevel) => void;
  onBack: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function StudySheetView({
  grade,
  initialSheetId,
  onChangeGrade,
  onBack,
}: StudySheetViewProps) {
  const sheets = useMemo(() => getStudySheetsForGrade(grade), [grade]);
  const [selectedId, setSelectedId] = useState<string>(() =>
    initialSheetId && sheets.some((s) => s.id === initialSheetId) ? initialSheetId : sheets[0]?.id ?? ''
  );
  const [mode, setMode] = useState<'single' | 'booklet'>('single');
  const [showAnswers, setShowAnswers] = useState(false);

  const activeSheet =
    sheets.find((s) => s.id === selectedId) ?? sheets[0];
  const visibleSheets = mode === 'booklet' ? sheets : activeSheet ? [activeSheet] : [];

  const handleGradeSwitch = (g: GradeLevel) => {
    const nextSheets = getStudySheetsForGrade(g);
    onChangeGrade(g);
    setSelectedId(nextSheets[0]?.id ?? '');
    setMode('single');
  };

  const handleDownload = () => {
    if (visibleSheets.length === 0) return;
    const isBooklet = mode === 'booklet';
    const safeCode = activeSheet ? activeSheet.code.replace(/[^a-zA-Z0-9.]/g, '_') : 'All';
    const fileName = isBooklet
      ? `Study_Guides_${grade}th_Grade_ALL_${sheets.length}_Topics${showAnswers ? '_KEY' : ''}.html`
      : `Study_Guide_${grade}th_Topic_${safeCode}${showAnswers ? '_KEY' : ''}.html`;
    const docTitle = isBooklet
      ? `Tourism English Academy — ${grade}th Grade Complete Exam Study Booklet`
      : `Tourism English Academy — ${grade}th Grade Topic ${activeSheet?.code}: ${activeSheet?.title}`;
    downloadStudySheetsHtml(visibleSheets, fileName, showAnswers, docTitle);
  };

  return (
    <div className="space-y-5">
      {/* Control Bar (hidden on print/PDF) */}
      <section className="no-print space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-slate-700 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to {grade}th Grade</span>
          </button>

          <div className="inline-flex overflow-hidden rounded-xl border border-stone-200 bg-stone-50 dark:border-slate-700 dark:bg-slate-900">
            {([10, 11, 12] as GradeLevel[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => handleGradeSwitch(g)}
                className={`min-h-[36px] px-3 text-xs font-semibold transition ${
                  grade === g
                    ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                    : 'text-slate-600 hover:bg-stone-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {g}th
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              Ready-to-Study Exam Sheets · Print / Save as PDF / Offline Attachment
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {grade}th Grade — Exam Study Guides
            </h1>
            <p className="mt-1 max-w-2xl text-xs text-slate-600 sm:text-sm dark:text-slate-300">
              One clean, printable page per topic with grammar, full vocabulary, dialogues, reading, practice quiz, role-play cases, and writing prompt. Use <strong>Print / Save as PDF</strong> or download an offline <strong>.HTML</strong> file to attach on WhatsApp, Teams, or email.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowAnswers((v) => !v)}
              className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition ${
                showAnswers
                  ? 'border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200'
                  : 'border-stone-200 bg-stone-50 text-slate-700 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {showAnswers ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              <span>{showAnswers ? 'Hide Answer Key' : 'Show Answer Key'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-teal-700/40 bg-teal-50 px-3.5 text-xs font-semibold text-teal-900 hover:bg-teal-100 dark:border-teal-500/40 dark:bg-teal-950/40 dark:text-teal-200"
            >
              <Download className="h-4 w-4" />
              <span>{mode === 'booklet' ? 'Download Booklet (.HTML)' : 'Download Page (.HTML)'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* Mode toggle + topic chips */}
        <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 pt-4 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setMode('single')}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
              mode === 'single'
                ? 'border-slate-900 bg-slate-900 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                : 'border-stone-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Single Topic</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('booklet')}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
              mode === 'booklet'
                ? 'border-slate-900 bg-slate-900 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                : 'border-stone-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <FileStack className="h-3.5 w-3.5" />
            <span>Full Booklet ({sheets.length} Topics)</span>
          </button>

          {mode === 'single' && (
            <div className="flex w-full flex-wrap gap-1.5 pt-1">
              {sheets.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedId(s.id)}
                  className={`min-h-[36px] rounded-xl border px-3 text-xs font-semibold transition ${
                    activeSheet?.id === s.id
                      ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                      : 'border-stone-200 bg-stone-50 text-slate-700 hover:border-teal-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {s.shortLabel}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Printable Study Sheet Paper(s) */}
      <div className="space-y-8 print:space-y-0">
        {visibleSheets.map((sheet, idx) => (
          <StudySheetPaper
            key={sheet.id}
            sheet={sheet}
            showAnswers={showAnswers}
            pageBreakBefore={idx > 0}
          />
        ))}
      </div>
    </div>
  );
}

function StudySheetPaper({
  sheet,
  showAnswers,
  pageBreakBefore,
}: {
  sheet: ExamStudySheet;
  showAnswers: boolean;
  pageBreakBefore: boolean;
}) {
  return (
    <article
      className={`print-full rounded-3xl border border-stone-300 bg-white p-6 text-slate-900 shadow-sm sm:p-9 dark:border-emerald-950/70 dark:bg-[#111C1A] dark:text-slate-100 ${
        pageBreakBefore ? 'print-page-break' : ''
      }`}
    >
      {/* Institutional Sheet Header */}
      <header className="flex flex-col justify-between gap-4 border-b-2 border-teal-700 pb-4 sm:flex-row sm:items-start">
        <div>
          <p className="text-[11px] font-bold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            {INSTITUTION.name} · {INSTITUTION.school} · {INSTITUTION.country}
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold leading-tight text-slate-900 dark:text-white">
            {sheet.grade}th Grade · {sheet.code} — {sheet.title}
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            {sheet.titleEs} · {sheet.hours} curricular hours · {sheet.pacing} · Teacher: {INSTITUTION.teacher}
          </p>
        </div>
        <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border-2 border-teal-700 bg-teal-50 px-3 py-2 text-center text-[11px] font-bold tracking-wider text-teal-800 uppercase dark:border-teal-400 dark:bg-teal-950/40 dark:text-teal-200">
          <BookOpen className="h-4 w-4 shrink-0" />
          <span>Exam Study Guide</span>
        </div>
      </header>

      {/* Blank Student Info Row */}
      <div className="mt-4 grid gap-3 rounded-xl border border-stone-300 bg-stone-50 px-4 py-2.5 text-xs font-semibold text-slate-700 sm:grid-cols-3 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-200">
        <div className="flex items-end gap-2">
          <span>Student:</span>
          <span className="h-4 flex-1 border-b border-slate-400" />
        </div>
        <div className="flex items-end gap-2">
          <span>Group:</span>
          <span className="h-4 flex-1 border-b border-slate-400" />
        </div>
        <div className="flex items-end gap-2">
          <span>Date:</span>
          <span className="h-4 flex-1 border-b border-slate-400" />
        </div>
      </div>

      {/* Achievements */}
      {sheet.achievements.length > 0 && (
        <section className="avoid-break mt-5">
          <h3 className="border-b border-stone-200 pb-1 text-xs font-bold tracking-wider text-teal-700 uppercase dark:border-slate-700 dark:text-teal-400">
            Official MEP Linguistic Achievements
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-700 dark:text-slate-300">
            {sheet.achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>
      )}

      {/* 3-Day Schedule */}
      {sheet.schedule.length > 0 && (
        <section className="avoid-break mt-5">
          <h3 className="border-b border-stone-200 pb-1 text-xs font-bold tracking-wider text-teal-700 uppercase dark:border-slate-700 dark:text-teal-400">
            Study &amp; Class Plan (4 Hours per Day)
          </h3>
          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
            {sheet.schedule.map((b) => (
              <div
                key={b.label}
                className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-xs dark:border-slate-700 dark:bg-slate-900/40"
              >
                <p className="font-mono text-[10px] font-bold text-teal-700 uppercase dark:text-teal-400">
                  {b.label}
                </p>
                <p className="mt-0.5 font-bold text-slate-900 dark:text-white">{b.title}</p>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">{b.focus}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 1. Grammar */}
      <section className="avoid-break mt-5">
        <h3 className="border-b border-stone-200 pb-1 text-xs font-bold tracking-wider text-teal-700 uppercase dark:border-slate-700 dark:text-teal-400">
          1. Key Grammar — {sheet.grammarTitle}
        </h3>
        <div className="mt-2.5 rounded-xl border border-stone-200 bg-stone-50 p-3.5 text-xs dark:border-slate-700 dark:bg-slate-900/40">
          <p className="text-slate-800 dark:text-slate-200">
            <strong>Rule:</strong> {sheet.grammarRule}
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700 dark:text-slate-300">
            {sheet.grammarExamples.map((ex) => (
              <li key={ex}>{ex}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Extra Reference (NATO Alphabet or CR Tax/Diet Codes) */}
      {sheet.extraReference && (
        <section className="avoid-break mt-5">
          <h3 className="border-b border-stone-200 pb-1 text-xs font-bold tracking-wider text-teal-700 uppercase dark:border-slate-700 dark:text-teal-400">
            {sheet.extraReference.title}
          </h3>
          <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400">
            {sheet.extraReference.note}
          </p>
          <div className="mt-2 grid grid-cols-2 gap-1.5 text-[11px] sm:grid-cols-3 md:grid-cols-4">
            {sheet.extraReference.items.map((it) => (
              <div
                key={it.key}
                className="rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-900/40"
              >
                <strong className="font-mono text-teal-700 dark:text-teal-400">{it.key}</strong>{' '}
                <span>{it.value}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 2. Essential Vocabulary Table */}
      <section className="mt-5">
        <h3 className="border-b border-stone-200 pb-1 text-xs font-bold tracking-wider text-teal-700 uppercase dark:border-slate-700 dark:text-teal-400">
          2. Essential Vocabulary ({sheet.vocab.length} Terms)
        </h3>
        <div className="mt-2.5 overflow-x-auto rounded-xl border border-stone-200 dark:border-slate-700">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="bg-teal-700 text-[10px] tracking-wider text-white uppercase">
                <th className="px-3 py-2">English</th>
                <th className="px-3 py-2">Español</th>
                <th className="px-3 py-2">Category</th>
                <th className="px-3 py-2">Example in Context</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 dark:divide-slate-700">
              {sheet.vocab.map((v, i) => (
                <tr
                  key={`${v.en}-${i}`}
                  className={i % 2 === 1 ? 'bg-stone-50/70 dark:bg-slate-900/30' : ''}
                >
                  <td className="px-3 py-1.5 font-semibold text-slate-900 dark:text-white">{v.en}</td>
                  <td className="px-3 py-1.5 text-slate-700 dark:text-slate-300">{v.es}</td>
                  <td className="px-3 py-1.5 text-[11px] text-slate-500 dark:text-slate-400">{v.category}</td>
                  <td className="px-3 py-1.5 text-[11px] text-slate-700 dark:text-slate-300">{v.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Model Dialogues */}
      <section className="mt-5">
        <h3 className="border-b border-stone-200 pb-1 text-xs font-bold tracking-wider text-teal-700 uppercase dark:border-slate-700 dark:text-teal-400">
          3. Model Dialogues to Practice
        </h3>
        <div className="mt-2.5 space-y-2.5">
          {sheet.dialogues.map((d) => (
            <div
              key={d.title}
              className="avoid-break rounded-xl border border-stone-200 bg-stone-50 p-3.5 text-xs dark:border-slate-700 dark:bg-slate-900/40"
            >
              <p className="font-bold text-slate-900 dark:text-white">
                {d.title}{' '}
                <span className="font-normal text-slate-500 dark:text-slate-400">— {d.setting}</span>
              </p>
              <div className="mt-2 space-y-1.5">
                {d.lines.map((l, li) => (
                  <p key={li} className="leading-snug text-slate-800 dark:text-slate-200">
                    <strong>{l.speaker}:</strong> {l.text}
                    <br />
                    <span className="text-[11px] italic text-slate-500 dark:text-slate-400">{l.es}</span>
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reading Practice */}
      {sheet.reading && (
        <section className="mt-5">
          <h3 className="border-b border-stone-200 pb-1 text-xs font-bold tracking-wider text-teal-700 uppercase dark:border-slate-700 dark:text-teal-400">
            Reading Practice — {sheet.reading.title}
          </h3>
          <p className="avoid-break mt-2.5 rounded-xl border border-stone-200 bg-stone-50 p-3.5 text-xs leading-relaxed text-slate-800 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-200">
            {sheet.reading.passage}
          </p>
          <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-xs">
            {sheet.reading.questions.map((q, qi) => (
              <li key={qi} className="avoid-break">
                <p className="font-semibold text-slate-900 dark:text-white">{q.prompt}</p>
                <div className="mt-1 grid gap-1 sm:grid-cols-2">
                  {q.options.map((o, oi) => {
                    const isKey = showAnswers && oi === q.answerIndex;
                    return (
                      <div
                        key={oi}
                        className={`rounded-lg px-2 py-1 text-[11px] ${
                          isKey
                            ? 'bg-teal-50 font-bold text-teal-800 ring-1 ring-teal-500 dark:bg-teal-950/50 dark:text-teal-200'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        ({OPTION_LETTERS[oi] ?? oi + 1}) {o} {isKey ? '✓' : ''}
                      </div>
                    );
                  })}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* 4. Exam Practice Quiz */}
      <section className="mt-5">
        <h3 className="border-b border-stone-200 pb-1 text-xs font-bold tracking-wider text-teal-700 uppercase dark:border-slate-700 dark:text-teal-400">
          4. Exam Practice Quiz ({sheet.quiz.length} Questions)
          {showAnswers ? ' — Answer Key Shown' : ''}
        </h3>
        <ol className="mt-3 list-decimal space-y-3 pl-5 text-xs">
          {sheet.quiz.map((q, qi) => (
            <li key={qi} className="avoid-break">
              <p className="font-semibold text-slate-900 dark:text-white">
                <span className="mr-1.5 rounded bg-teal-100 px-1.5 py-0.5 text-[10px] font-bold text-teal-800 uppercase dark:bg-teal-950/60 dark:text-teal-300">
                  {q.category}
                </span>
                {q.prompt}
              </p>
              <div className="mt-1 grid gap-1 sm:grid-cols-2">
                {q.options.map((o, oi) => {
                  const isKey = showAnswers && oi === q.answerIndex;
                  return (
                    <div
                      key={oi}
                      className={`rounded-lg px-2 py-1 text-[11px] ${
                        isKey
                          ? 'bg-teal-50 font-bold text-teal-800 ring-1 ring-teal-500 dark:bg-teal-950/50 dark:text-teal-200'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      ({OPTION_LETTERS[oi] ?? oi + 1}) {o} {isKey ? '✓' : ''}
                    </div>
                  );
                })}
              </div>
              {showAnswers && (
                <p className="mt-1 text-[11px] text-teal-800 dark:text-teal-300">
                  <strong>Answer:</strong> {OPTION_LETTERS[q.answerIndex] ?? q.answerIndex + 1} — {q.explanation}
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* 5. Role-Play Cases */}
      <section className="mt-5">
        <h3 className="border-b border-stone-200 pb-1 text-xs font-bold tracking-wider text-teal-700 uppercase dark:border-slate-700 dark:text-teal-400">
          5. Oral / Role-Play Cases
        </h3>
        <div className="mt-2.5 space-y-2.5">
          {sheet.simulations.map((sim, si) => (
            <div
              key={si}
              className="avoid-break rounded-xl border border-stone-200 bg-stone-50 p-3 text-xs dark:border-slate-700 dark:bg-slate-900/40"
            >
              <p className="font-bold text-slate-900 dark:text-white">
                Case {si + 1}: {sim.context}
              </p>
              <p className="mt-0.5 text-slate-700 dark:text-slate-300">
                <em>Client:</em> “{sim.guestLine}”
              </p>
              {showAnswers ? (
                <div className="mt-2 rounded-lg border-l-2 border-teal-600 bg-teal-50 px-3 py-1.5 text-[11px] text-teal-900 dark:bg-teal-950/40 dark:text-teal-200">
                  <strong>Model Response:</strong> {sim.bestResponse}
                  <br />
                  <span className="opacity-80">{sim.feedback}</span>
                </div>
              ) : (
                <div className="mt-2 space-y-4 pt-2">
                  <div className="border-b border-dashed border-slate-400" />
                  <div className="border-b border-dashed border-slate-400" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 6. Writing Exam Task */}
      <section className="avoid-break mt-5">
        <h3 className="border-b border-stone-200 pb-1 text-xs font-bold tracking-wider text-teal-700 uppercase dark:border-slate-700 dark:text-teal-400">
          6. Writing Exam Task — {sheet.writing.title}
        </h3>
        <div className="mt-2.5 rounded-xl border border-stone-200 bg-stone-50 p-3.5 text-xs dark:border-slate-700 dark:bg-slate-900/40">
          <p className="text-slate-800 dark:text-slate-200">{sheet.writing.instructions}</p>
          <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400">
            <strong>Sentence starters:</strong> {sheet.writing.starters.join(' · ')}
          </p>
          <div className="mt-3 space-y-6 pt-1">
            <div className="border-b border-dashed border-slate-400" />
            <div className="border-b border-dashed border-slate-400" />
            <div className="border-b border-dashed border-slate-400" />
            <div className="border-b border-dashed border-slate-400" />
          </div>
          <p className="mt-3 text-[11px] text-slate-600 dark:text-slate-400">
            <strong>Self-Check:</strong>{' '}
            {sheet.writing.checklist.map((c) => `☐ ${c}`).join(' · ')}
          </p>
        </div>
      </section>

      <footer className="mt-6 border-t border-stone-200 pt-3 text-center text-[10px] text-slate-500 dark:border-slate-700 dark:text-slate-400">
        {INSTITUTION.name} · {INSTITUTION.specialty} ({INSTITUTION.subarea}) · {INSTITUTION.school} ·{' '}
        {INSTITUTION.teacher} · {showAnswers ? 'Teacher Answer Key Edition' : 'Student Study Edition'}
      </footer>
    </article>
  );
}
