import { useState } from 'react';
import {
  Award,
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  Lock,
  Play,
} from 'lucide-react';
import type { GradeLevel } from '../data/curriculum';
import { GRADE_PLANS, INSTITUTION } from '../data/curriculum';
import { OFFICIAL_GRADE_META, OFFICIAL_TOPIC_ALIGNMENTS } from '../data/officialMepPlans';
import {
  formatBreakDates,
  formatBreakWindow,
  formatPointWindow,
  type AcademicCalendarConfig,
} from '../utils/teacherStore';
import { AnnualTimeline } from './AnnualTimeline';
import { ImageWithFallback } from './ImageWithFallback';

interface GradeViewProps {
  grade: GradeLevel;
  lockedUnitIds: Record<string, boolean>;
  lockedActivityIds?: Record<string, boolean>;
  calendar?: AcademicCalendarConfig;
  onOpenUnit: (unitId: string) => void;
  onOpenUnit1Subtopic?: (subId: 't1' | 't2' | 't3') => void;
  onOpenG10Subtopic?: (subId: 't4' | 't5' | 't6' | 't7' | 't8' | 't9') => void;
  onOpenG11Subtopic?: (subId: 't10' | 't11' | 't12' | 't13' | 't14' | 't15' | 't16' | 't17') => void;
  onOpenG12Subtopic?: (subId: 't18' | 't19' | 't20' | 't21' | 't22' | 't23' | 't24' | 't25' | 't26') => void;
  onOpenHtmlTopics: () => void;
  onOpenStudySheets: (grade: GradeLevel) => void;
  onOpenCapstone?: () => void;
}

export function GradeView({
  grade,
  lockedUnitIds,
  lockedActivityIds = {},
  calendar,
  onOpenUnit,
  onOpenUnit1Subtopic,
  onOpenG10Subtopic,
  onOpenG11Subtopic,
  onOpenG12Subtopic,
  onOpenHtmlTopics,
  onOpenStudySheets,
  onOpenCapstone,
}: GradeViewProps) {
  const plan = GRADE_PLANS.find((g) => g.grade === grade) ?? GRADE_PLANS[0];
  const officialMeta = OFFICIAL_GRADE_META[plan.grade];
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(null);
  const [showPlanMeta, setShowPlanMeta] = useState(false);

  const displayedMilestones = calendar
    ? [
        { label: 'Inicio de clases', window: formatPointWindow(calendar.schoolStart), dates: calendar.schoolStart.date ?? '' },
        { label: 'Fin del I Período', window: formatPointWindow(calendar.period1End), dates: calendar.period1End.date ?? '' },
        { label: 'Fin del II Período', window: formatPointWindow(calendar.period2End), dates: calendar.period2End.date ?? '' },
        ...[calendar.holyWeek, calendar.midYearVacation, ...calendar.extraBreaks].map((b) => ({
          label: b.label,
          window: formatBreakWindow(b),
          dates: formatBreakDates(b),
        })),
        ...officialMeta.calendarMilestones
          .filter((m) => m.kind !== 'break')
          .map((m) => ({ label: m.label, window: m.window, dates: '' })),
      ]
    : officialMeta.calendarMilestones.map((m) => ({ label: m.label, window: m.window, dates: '' }));

  return (
    <div className="space-y-6">
      {/* Grade Banner */}
      <section className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="relative h-44 w-full overflow-hidden sm:h-52">
          <ImageWithFallback
            src={plan.heroImage}
            alt={plan.heroAlt}
            eager
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <p className="text-xs font-semibold tracking-wider text-teal-200 uppercase">
              {plan.weeklyHours} hours/week · {plan.totalHours} total hours · {plan.unitCount} units · {plan.topicCount} topics
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-4xl">
              {plan.label} — Rural Tourism
            </h1>
          </div>
        </div>
        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-600 dark:text-slate-300">{plan.summary}</p>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowPlanMeta((v) => !v)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-slate-700 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>{showPlanMeta ? 'Hide MEP Plan' : 'MEP Plan Details'}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenStudySheets(plan.grade)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 text-xs font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Exam Summary PDF</span>
            </button>
          </div>
        </div>

        {showPlanMeta && (
          <div className="grid gap-4 border-t border-stone-100 bg-stone-50/60 p-5 text-xs md:grid-cols-3 dark:border-slate-800 dark:bg-slate-900/40">
            <div>
              <p className="font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                Values & Attitudes
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-600 dark:text-slate-300">
                {officialMeta.valuesAndAttitudes.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                Calendar Milestones {calendar ? `(${calendar.schoolYear})` : ''}
              </p>
              <ul className="mt-1.5 space-y-1.5 text-slate-700 dark:text-slate-300">
                {displayedMilestones.map((m) => (
                  <li key={`${m.label}-${m.window}`} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 dark:bg-[#111C1A]">
                    <div>
                      <span className="font-medium">{m.label}</span>
                      {m.dates && <p className="text-[10px] text-slate-500 dark:text-slate-400">{m.dates}</p>}
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-teal-700 dark:text-teal-400">{m.window}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                Required Materials & Equipment
              </p>
              <p className="mt-1.5 text-slate-600 dark:text-slate-300">
                {officialMeta.requiredEquipment.join(', ')}.
              </p>
              <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
                Curriculum base: {officialMeta.title} ({INSTITUTION.school} · by Teacher {INSTITUTION.teacher}).
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Interactive Official MEP Annual Pacing Timeline */}
      <AnnualTimeline
        plan={plan}
        lockedUnitIds={lockedUnitIds}
        calendar={calendar}
        onOpenUnit={onOpenUnit}
      />

      {/* Units */}
      <div className="space-y-6">
        {plan.units.map((unit) => {
          const isLocked = Boolean(lockedUnitIds[unit.id]);
          const isInteractive = unit.status === 'interactive';
          const canLaunch = isInteractive && !isLocked;

          return (
            <article
              key={unit.id}
              className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]"
            >
              <div className="grid md:grid-cols-[260px_1fr]">
                <div className="relative h-44 md:h-auto">
                  <ImageWithFallback
                    src={unit.image}
                    alt={unit.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                        Unit {unit.unitNumber} · {unit.hours} hours ·{' '}
                        {isLocked
                          ? 'Locked by teacher'
                          : isInteractive
                            ? 'Interactive module ready'
                            : 'Structured · Pending interactive build'}
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-white">
                        {unit.title}
                        <span className="ml-2 text-base font-normal text-slate-500 dark:text-slate-400">
                          {unit.titleEs}
                        </span>
                      </h2>
                    </div>

                    {isLocked ? (
                      <span className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-amber-100 px-4 text-xs font-semibold text-amber-900 dark:bg-amber-950/50 dark:text-amber-200">
                        <Lock className="h-4 w-4" />
                        <span>Locked</span>
                      </span>
                    ) : canLaunch ? (
                      <button
                        type="button"
                        onClick={() => onOpenUnit(unit.id)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
                      >
                        <Play className="h-4 w-4 fill-current" />
                        <span>Open Unit {unit.unitNumber}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={onOpenHtmlTopics}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-4 text-xs font-semibold text-slate-700 hover:border-teal-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                      >
                        <Clock className="h-4 w-4" />
                        <span>Pending · Attach HTML</span>
                      </button>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{unit.description}</p>

                  {/* Topics & expandable 4-stage pedagogical mediation */}
                  <div className="mt-5 space-y-2.5">
                    {unit.topics.map((topic) => {
                      const open = expandedTopicId === topic.id;
                      const official = OFFICIAL_TOPIC_ALIGNMENTS[topic.id];
                      return (
                        <div
                          key={topic.id}
                          className="rounded-2xl border border-stone-200/80 bg-stone-50/70 dark:border-slate-800 dark:bg-slate-900/40"
                        >
                          <div className="flex items-center justify-between gap-2 px-4 py-3">
                            <button
                              type="button"
                              onClick={() => setExpandedTopicId(open ? null : topic.id)}
                              className="flex min-h-[42px] flex-1 items-center justify-between gap-3 text-left"
                            >
                              <div>
                                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                  {topic.number}. {topic.title}
                                </p>
                                <p className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                                  {topic.hours} h{official ? ` · ${official.pacing}` : ''} · {topic.skills.join(', ')}
                                </p>
                              </div>
                              {open ? (
                                <ChevronUp className="h-4 w-4 shrink-0 text-slate-500" />
                              ) : (
                                <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" />
                              )}
                            </button>
                            {!isLocked && Boolean(lockedActivityIds[topic.id]) && (
                              <span className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-xl border border-amber-300 bg-amber-50 px-3 text-xs font-semibold text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                                <Lock className="h-3 w-3" />
                                <span>Bloqueada</span>
                              </span>
                            )}
                            {!isLocked &&
                              !lockedActivityIds[topic.id] &&
                              unit.id === 'g10-u1' &&
                              onOpenUnit1Subtopic &&
                              (topic.id === 't1' || topic.id === 't2' || topic.id === 't3') && (
                                <button
                                  type="button"
                                  onClick={() => onOpenUnit1Subtopic(topic.id as 't1' | 't2' | 't3')}
                                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-xl bg-teal-700 px-3 text-xs font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
                                >
                                  <Play className="h-3 w-3 fill-current" />
                                  <span>10h Practice</span>
                                </button>
                              )}
                            {!isLocked &&
                              !lockedActivityIds[topic.id] &&
                              (unit.id === 'g10-u2' || unit.id === 'g10-u3') &&
                              onOpenG10Subtopic &&
                              (['t4', 't5', 't6', 't7', 't8', 't9'] as string[]).includes(topic.id) && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenG10Subtopic(topic.id as 't4' | 't5' | 't6' | 't7' | 't8' | 't9')
                                  }
                                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-xl bg-teal-700 px-3 text-xs font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
                                >
                                  <Play className="h-3 w-3 fill-current" />
                                  <span>10h Practice</span>
                                </button>
                              )}
                            {!isLocked &&
                              !lockedActivityIds[topic.id] &&
                              unit.grade === 11 &&
                              onOpenG11Subtopic &&
                              (['t10', 't11', 't12', 't13', 't14', 't15', 't16', 't17'] as string[]).includes(topic.id) && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenG11Subtopic(
                                      topic.id as 't10' | 't11' | 't12' | 't13' | 't14' | 't15' | 't16' | 't17'
                                    )
                                  }
                                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-xl bg-teal-700 px-3 text-xs font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
                                >
                                  <Play className="h-3 w-3 fill-current" />
                                  <span>5h Practice</span>
                                </button>
                              )}
                            {!isLocked &&
                              !lockedActivityIds[topic.id] &&
                              unit.grade === 12 &&
                              onOpenG12Subtopic &&
                              (['t18', 't19', 't20', 't21', 't22', 't23', 't24', 't25', 't26'] as string[]).includes(topic.id) && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenG12Subtopic(
                                      topic.id as 't18' | 't19' | 't20' | 't21' | 't22' | 't23' | 't24' | 't25' | 't26'
                                    )
                                  }
                                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-xl bg-teal-700 px-3 text-xs font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
                                >
                                  <Play className="h-3 w-3 fill-current" />
                                  <span>10h Practice</span>
                                </button>
                              )}
                          </div>

                          {open && (
                            <div className="space-y-3 border-t border-stone-200/70 px-4 py-3.5 text-xs dark:border-slate-800">
                              {official && (
                                <div className="rounded-xl border border-teal-600/25 bg-teal-50/60 p-3 dark:border-teal-500/30 dark:bg-teal-950/30">
                                  <p className="font-semibold tracking-wider text-teal-800 uppercase dark:text-teal-300">
                                    Official MEP Linguistic Achievements ({official.pacing})
                                  </p>
                                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-200">
                                    {official.achievements.map((ach) => (
                                      <li key={ach}>{ach}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              <p className="text-slate-700 dark:text-slate-300">
                                <strong>Learning Outcome:</strong> {topic.learningOutcome}
                              </p>
                              <p className="text-slate-700 dark:text-slate-300">
                                <strong>Grammar Focus:</strong> {topic.grammarFocus}
                              </p>
                              <p className="text-slate-700 dark:text-slate-300">
                                <strong>Key Vocabulary:</strong> {topic.vocabFocus.join(', ')}
                              </p>
                              <div className="grid gap-2 sm:grid-cols-2">
                                <div className="rounded-xl bg-white p-2.5 dark:bg-[#111C1A]">
                                  <strong className="text-teal-700 dark:text-teal-400">1. Pre-Task</strong>
                                  <p className="mt-0.5 text-slate-600 dark:text-slate-300">{topic.mediation.preTask}</p>
                                </div>
                                <div className="rounded-xl bg-white p-2.5 dark:bg-[#111C1A]">
                                  <strong className="text-teal-700 dark:text-teal-400">2. Task Rehearsal</strong>
                                  <p className="mt-0.5 text-slate-600 dark:text-slate-300">{topic.mediation.taskRehearsal}</p>
                                </div>
                                <div className="rounded-xl bg-white p-2.5 dark:bg-[#111C1A]">
                                  <strong className="text-teal-700 dark:text-teal-400">3. Post-Task</strong>
                                  <p className="mt-0.5 text-slate-600 dark:text-slate-300">{topic.mediation.postTask}</p>
                                </div>
                                <div className="rounded-xl bg-white p-2.5 dark:bg-[#111C1A]">
                                  <strong className="text-teal-700 dark:text-teal-400">4. Assessment</strong>
                                  <p className="mt-0.5 text-slate-600 dark:text-slate-300">{topic.mediation.assessment}</p>
                                </div>
                              </div>
                              <p className="text-[11px] italic text-slate-500 dark:text-slate-400">
                                {topic.evidenceNote}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* 10th Grade Official MEP Final Review & Capstone */}
      {plan.grade === 10 && onOpenCapstone && (
        <section className="flex flex-col gap-4 rounded-3xl border border-teal-600/30 bg-teal-50/70 p-6 sm:flex-row sm:items-center sm:justify-between dark:border-teal-500/30 dark:bg-teal-950/30">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-teal-800 uppercase dark:text-teal-300">
                Official MEP Review — Final Results · NOV W3–DEC W3
              </p>
              <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                10th Grade Final Review &amp; Capstone
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-slate-700 dark:text-slate-300">
                90-hour completion summary across Units 1–3, an 18-question cumulative exam, 2 rural tourism reading passages, and a printable final report.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenCapstone}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Open Final Review</span>
          </button>
        </section>
      )}
    </div>
  );
}
