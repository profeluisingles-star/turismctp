import { INSTITUTION } from '../data/curriculum';
import type { GradeLevel } from '../data/curriculum';
import { GRADE11_UNITS } from '../data/grade11UnitsData';
import { GRADE12_UNITS } from '../data/grade12UnitsData';
import { NATO_ALPHABET, UNIT1_SUBTOPIC_ORDER, UNIT1_SUBTOPICS } from '../data/unit1SubtopicsData';
import { UNIT2_SUBTOPIC_ORDER, UNIT2_SUBTOPICS } from '../data/unit2SubtopicsData';
import { UNIT3_SUBTOPIC_ORDER, UNIT3_SUBTOPICS } from '../data/unit3SubtopicsData';
import type { InteractiveUnitContent } from '../types/unitModule';

export interface StudySheetVocab {
  category: string;
  en: string;
  es: string;
  example: string;
}

export interface StudySheetDialogue {
  title: string;
  setting: string;
  lines: Array<{ speaker: string; text: string; es: string }>;
}

export interface StudySheetQuizItem {
  category: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface StudySheetSimItem {
  context: string;
  guestLine: string;
  bestResponse: string;
  feedback: string;
}

export interface ExamStudySheet {
  id: string;
  grade: GradeLevel;
  unitNumber: number;
  code: string;
  shortLabel: string;
  title: string;
  titleEs: string;
  hours: number;
  pacing: string;
  summary: string;
  achievements: string[];
  schedule: Array<{ label: string; title: string; focus: string }>;
  grammarTitle: string;
  grammarRule: string;
  grammarExamples: string[];
  vocab: StudySheetVocab[];
  dialogues: StudySheetDialogue[];
  reading?: {
    title: string;
    passage: string;
    questions: Array<{ prompt: string; options: string[]; answerIndex: number }>;
  };
  extraReference?: {
    title: string;
    note: string;
    items: Array<{ key: string; value: string }>;
  };
  quiz: StudySheetQuizItem[];
  simulations: StudySheetSimItem[];
  writing: {
    title: string;
    instructions: string;
    minWords: number;
    maxWords: number;
    starters: string[];
    checklist: string[];
  };
}

function buildFromUnit1(id: 't1' | 't2' | 't3'): ExamStudySheet {
  const s = UNIT1_SUBTOPICS[id];
  return {
    id: s.id,
    grade: 10,
    unitNumber: 1,
    code: `1.${s.number}`,
    shortLabel: `1.${s.number} ${s.shortTitle}`,
    title: s.title,
    titleEs: s.titleEs,
    hours: s.hours,
    pacing: s.pacing,
    summary: s.subtitle,
    achievements: s.achievements,
    schedule: s.lessonPlan.map((b) => ({
      label: b.hoursLabel,
      title: b.title,
      focus: b.focus,
    })),
    grammarTitle: s.grammarTitle,
    grammarRule: s.grammarRule,
    grammarExamples: s.grammarExamples,
    vocab: s.vocab.map((v) => ({
      category: v.category,
      en: v.en,
      es: v.es,
      example: v.example,
    })),
    dialogues: s.dialogues.map((d) => ({
      title: d.title,
      setting: d.setting,
      lines: d.lines.map((l) => ({ speaker: l.speaker, text: l.text, es: l.es })),
    })),
    reading: {
      title: s.reading.title,
      passage: s.reading.passage,
      questions: s.reading.questions.map((q) => ({
        prompt: q.prompt,
        options: q.options,
        answerIndex: q.answerIndex,
      })),
    },
    extraReference:
      id === 't2'
        ? {
            title: 'Quick Phonetic Spelling Reference (NATO Alphabet)',
            note: 'Use these words to confirm names, emails, and confirmation codes clearly by phone.',
            items: Object.entries(NATO_ALPHABET).map(([key, value]) => ({ key, value })),
          }
        : undefined,
    quiz: s.quiz.map((q) => ({
      category: q.category,
      prompt: q.prompt,
      options: q.options,
      answerIndex: q.answerIndex,
      explanation: q.explanation,
    })),
    simulations: s.simulations.map((sim) => {
      const correct = sim.options.find((o) => o.isCorrect) ?? sim.options[0];
      return {
        context: sim.context,
        guestLine: sim.guestLine,
        bestResponse: correct.label,
        feedback: correct.feedback,
      };
    }),
    writing: {
      title: s.writing.title,
      instructions: s.writing.instructions,
      minWords: s.writing.minWords,
      maxWords: s.writing.maxWords,
      starters: s.writing.starters,
      checklist: s.writing.checklist,
    },
  };
}

function buildFromExt(id: 't4' | 't5' | 't6' | 't7' | 't8' | 't9'): ExamStudySheet {
  const s = id === 't4' || id === 't5' || id === 't6' ? UNIT2_SUBTOPICS[id] : UNIT3_SUBTOPICS[id];
  return {
    id: s.id,
    grade: 10,
    unitNumber: s.unitNumber,
    code: s.number,
    shortLabel: `${s.number} ${s.shortTitle}`,
    title: s.title,
    titleEs: s.titleEs,
    hours: s.hours,
    pacing: s.pacing,
    summary: s.subtitle,
    achievements: s.achievements,
    schedule: s.lessonPlan.map((b) => ({
      label: b.hoursLabel,
      title: b.title,
      focus: b.focus,
    })),
    grammarTitle: s.grammarTitle,
    grammarRule: s.grammarRule,
    grammarExamples: s.grammarExamples,
    vocab: s.vocab.map((v) => ({
      category: v.category,
      en: v.en,
      es: v.es,
      example: v.example,
    })),
    dialogues: s.dialogues.map((d) => ({
      title: d.title,
      setting: d.setting,
      lines: d.lines.map((l) => ({ speaker: l.speaker, text: l.text, es: l.es })),
    })),
    reading: {
      title: s.reading.title,
      passage: s.reading.passage,
      questions: s.reading.questions.map((q) => ({
        prompt: q.prompt,
        options: q.options,
        answerIndex: q.answerIndex,
      })),
    },
    extraReference:
      id === 't6'
        ? {
            title: 'Costa Rica Restaurant Tax & Dietary Code Reference',
            note: 'Key formulas and menu icons to remember for Unit 2 billing and allergen exam questions.',
            items: [
              { key: '10%', value: 'Mandatory service charge (cargo de servicio)' },
              { key: '13%', value: 'National sales tax (IVA)' },
              { key: 'GF', value: 'Gluten-free (sin gluten / maíz)' },
              { key: 'DF', value: 'Dairy-free (sin lácteos)' },
              { key: 'V', value: 'Vegetarian (vegetariano)' },
              { key: 'VG', value: 'Vegan (vegano)' },
            ],
          }
        : undefined,
    quiz: s.quiz.map((q) => ({
      category: q.category,
      prompt: q.prompt,
      options: q.options,
      answerIndex: q.answerIndex,
      explanation: q.explanation,
    })),
    simulations: s.simulations.map((sim) => {
      const correct = sim.options.find((o) => o.isCorrect) ?? sim.options[0];
      return {
        context: sim.context,
        guestLine: sim.guestLine,
        bestResponse: correct.label,
        feedback: correct.feedback,
      };
    }),
    writing: {
      title: s.writing.title,
      instructions: s.writing.instructions,
      minWords: s.writing.minWords,
      maxWords: s.writing.maxWords,
      starters: s.writing.starters,
      checklist: s.writing.checklist,
    },
  };
}

function buildFromInteractiveUnit(u: InteractiveUnitContent): ExamStudySheet {
  return {
    id: u.unitId,
    grade: u.grade,
    unitNumber: u.unitNumber,
    code: `U${u.unitNumber}`,
    shortLabel: `U${u.unitNumber} ${u.title}`,
    title: u.title,
    titleEs: u.titleEs,
    hours: u.hours,
    pacing: u.topicsLabel,
    summary: u.summary,
    achievements: [],
    schedule: [],
    grammarTitle: u.grammarTipTitle,
    grammarRule: u.grammarTipBody,
    grammarExamples: u.grammarExamples,
    vocab: u.vocab.map((v) => ({
      category: v.category,
      en: v.en,
      es: v.es,
      example: v.example,
    })),
    dialogues: u.dialogues.map((d) => ({
      title: d.title,
      setting: d.setting,
      lines: d.lines.map((l) => ({ speaker: l.speaker, text: l.text, es: l.es })),
    })),
    quiz: u.quiz.map((q) => ({
      category: q.category,
      prompt: q.prompt,
      options: q.options,
      answerIndex: q.answerIndex,
      explanation: q.explanation,
    })),
    simulations: u.simulations.map((sim) => {
      const correct = sim.options.find((o) => o.isCorrect) ?? sim.options[0];
      return {
        context: sim.context,
        guestLine: sim.guestLine,
        bestResponse: correct.label,
        feedback: correct.feedback,
      };
    }),
    writing: {
      title: u.writing.title,
      instructions: u.writing.instructions,
      minWords: u.writing.minWords,
      maxWords: u.writing.maxWords,
      starters: u.writing.starters,
      checklist: [
        `Meets word count (${u.writing.minWords}–${u.writing.maxWords} words)`,
        'Uses key vocabulary from this unit accurately',
        'Uses polite, professional tourism English',
        'Includes clear grammar structures from the unit',
      ],
    },
  };
}

export function getStudySheetsForGrade(grade: GradeLevel): ExamStudySheet[] {
  if (grade === 10) {
    return [
      ...UNIT1_SUBTOPIC_ORDER.map(buildFromUnit1),
      ...UNIT2_SUBTOPIC_ORDER.map(buildFromExt),
      ...UNIT3_SUBTOPIC_ORDER.map(buildFromExt),
    ];
  }
  if (grade === 11) {
    return Object.values(GRADE11_UNITS)
      .sort((a, b) => a.unitNumber - b.unitNumber)
      .map(buildFromInteractiveUnit);
  }
  return Object.values(GRADE12_UNITS)
    .sort((a, b) => a.unitNumber - b.unitNumber)
    .map(buildFromInteractiveUnit);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function downloadStudySheetsHtml(
  sheets: ExamStudySheet[],
  fileName: string,
  includeAnswers: boolean,
  docTitle: string
) {
  const letters = ['A', 'B', 'C', 'D'];

  const renderSheet = (sheet: ExamStudySheet, idx: number) => {
    const vocabRows = sheet.vocab
      .map(
        (v) =>
          `<tr><td><strong>${escapeHtml(v.en)}</strong></td><td>${escapeHtml(v.es)}</td><td class="muted">${escapeHtml(v.category)}</td><td>${escapeHtml(v.example)}</td></tr>`
      )
      .join('');

    const dlgHtml = sheet.dialogues
      .map(
        (d) => `
        <div class="box">
          <div class="box-title">${escapeHtml(d.title)} <span class="muted">— ${escapeHtml(d.setting)}</span></div>
          ${d.lines
            .map(
              (l) =>
                `<p class="line"><strong>${escapeHtml(l.speaker)}:</strong> ${escapeHtml(l.text)}<br><span class="es">${escapeHtml(l.es)}</span></p>`
            )
            .join('')}
        </div>`
      )
      .join('');

    const readingHtml = sheet.reading
      ? `
      <section class="sec">
        <h3>Reading Practice: ${escapeHtml(sheet.reading.title)}</h3>
        <div class="box"><p>${escapeHtml(sheet.reading.passage)}</p></div>
        <ol class="qlist">
          ${sheet.reading.questions
            .map(
              (q) => `
              <li>
                <strong>${escapeHtml(q.prompt)}</strong>
                <div class="opts">
                  ${q.options
                    .map(
                      (o, oi) =>
                        `<div class="${includeAnswers && oi === q.answerIndex ? 'ans' : ''}">${letters[oi] || oi + 1}. ${escapeHtml(o)}${includeAnswers && oi === q.answerIndex ? ' ✓' : ''}</div>`
                    )
                    .join('')}
                </div>
              </li>`
            )
            .join('')}
        </ol>
      </section>`
      : '';

    const extraRefHtml = sheet.extraReference
      ? `
      <section class="sec">
        <h3>${escapeHtml(sheet.extraReference.title)}</h3>
        <p class="muted" style="margin-bottom:6px">${escapeHtml(sheet.extraReference.note)}</p>
        <div class="ref-grid">
          ${sheet.extraReference.items
            .map((it) => `<div class="ref-item"><strong>${escapeHtml(it.key)}</strong> — ${escapeHtml(it.value)}</div>`)
            .join('')}
        </div>
      </section>`
      : '';

    const quizHtml = sheet.quiz
      .map(
        (q, qi) => `
        <li class="avoid-break">
          <span class="tag">${escapeHtml(q.category)}</span> <strong>${escapeHtml(q.prompt)}</strong>
          <div class="opts">
            ${q.options
              .map(
                (o, oi) =>
                  `<div class="${includeAnswers && oi === q.answerIndex ? 'ans' : ''}">(${letters[oi] || oi + 1}) ${escapeHtml(o)}${includeAnswers && oi === q.answerIndex ? ' ✓' : ''}</div>`
              )
              .join('')}
          </div>
          ${includeAnswers ? `<p class="exp"><strong>Key ${qi + 1}:</strong> ${letters[q.answerIndex] || q.answerIndex + 1} — ${escapeHtml(q.explanation)}</p>` : ''}
        </li>`
      )
      .join('');

    const simsHtml = sheet.simulations
      .map(
        (sim, si) => `
        <div class="box avoid-break">
          <div class="box-title">Case ${si + 1}: ${escapeHtml(sim.context)}</div>
          <p class="line"><em>Client:</em> “${escapeHtml(sim.guestLine)}”</p>
          ${
            includeAnswers
              ? `<p class="ans-line"><strong>Model Response:</strong> ${escapeHtml(sim.bestResponse)}<br><span class="muted">${escapeHtml(sim.feedback)}</span></p>`
              : `<div class="write-lines"><div></div><div></div></div>`
          }
        </div>`
      )
      .join('');

    const achievementsHtml = sheet.achievements.length
      ? `
      <section class="sec avoid-break">
        <h3>Official MEP Linguistic Achievements</h3>
        <ul>${sheet.achievements.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul>
      </section>`
      : '';

    const scheduleHtml = sheet.schedule.length
      ? `
      <section class="sec avoid-break">
        <h3>Study &amp; Class Plan (4 Hours per Day)</h3>
        <div class="sched-grid">
          ${sheet.schedule
            .map(
              (b) =>
                `<div class="sched-box"><div class="tag">${escapeHtml(b.label)}</div><strong>${escapeHtml(b.title)}</strong><p>${escapeHtml(b.focus)}</p></div>`
            )
            .join('')}
        </div>
      </section>`
      : '';

    return `
    <article class="sheet ${idx > 0 ? 'page-break' : ''}">
      <header class="sheet-head">
        <div>
          <div class="eyebrow">${escapeHtml(INSTITUTION.name)} · ${escapeHtml(INSTITUTION.school)} · ${escapeHtml(INSTITUTION.country)}</div>
          <h1>${sheet.grade}th Grade · ${escapeHtml(sheet.code)} — ${escapeHtml(sheet.title)}</h1>
          <div class="sub">${escapeHtml(sheet.titleEs)} · ${sheet.hours} hours · ${escapeHtml(sheet.pacing)} · Teacher: ${escapeHtml(INSTITUTION.teacher)}</div>
        </div>
        <div class="badge">EXAM STUDY<br>GUIDE</div>
      </header>

      <div class="student-bar">
        <div>Student Name: <span></span></div>
        <div>Group: <span></span></div>
        <div>Date: <span></span></div>
      </div>

      ${achievementsHtml}
      ${scheduleHtml}

      <section class="sec avoid-break">
        <h3>1. Key Grammar: ${escapeHtml(sheet.grammarTitle)}</h3>
        <div class="box">
          <p><strong>Rule:</strong> ${escapeHtml(sheet.grammarRule)}</p>
          <ul>${sheet.grammarExamples.map((ex) => `<li>${escapeHtml(ex)}</li>`).join('')}</ul>
        </div>
      </section>

      ${extraRefHtml}

      <section class="sec">
        <h3>2. Essential Vocabulary (${sheet.vocab.length} Terms)</h3>
        <table>
          <thead><tr><th>English</th><th>Español</th><th>Category</th><th>Example in Context</th></tr></thead>
          <tbody>${vocabRows}</tbody>
        </table>
      </section>

      <section class="sec">
        <h3>3. Model Dialogues to Practice</h3>
        ${dlgHtml}
      </section>

      ${readingHtml}

      <section class="sec">
        <h3>4. Exam Practice Quiz (${sheet.quiz.length} Questions)${includeAnswers ? ' — ANSWER KEY INCLUDED' : ''}</h3>
        <ol class="qlist">${quizHtml}</ol>
      </section>

      <section class="sec">
        <h3>5. Oral / Role-Play Cases</h3>
        ${simsHtml}
      </section>

      <section class="sec avoid-break">
        <h3>6. Writing Exam Task: ${escapeHtml(sheet.writing.title)}</h3>
        <div class="box">
          <p>${escapeHtml(sheet.writing.instructions)}</p>
          <p class="muted"><strong>Sentence starters:</strong> ${sheet.writing.starters.map(escapeHtml).join(' · ')}</p>
          <div class="write-lines"><div></div><div></div><div></div><div></div></div>
          <p class="muted" style="margin-top:8px"><strong>Self-Check:</strong> ${sheet.writing.checklist.map((c) => `☐ ${escapeHtml(c)}`).join(' &nbsp; ')}</p>
        </div>
      </section>

      <footer>
        ${escapeHtml(INSTITUTION.name)} · ${escapeHtml(INSTITUTION.specialty)} (${escapeHtml(INSTITUTION.subarea)}) · ${escapeHtml(INSTITUTION.school)} · ${escapeHtml(INSTITUTION.teacher)}
        ${includeAnswers ? ' · Teacher Answer Key Edition' : ' · Student Study Edition'}
      </footer>
    </article>`;
  };

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(docTitle)}</title>
<style>
  @page { size: letter; margin: 12mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; color: #0f172a; background: #f1f5f9; font-size: 12px; line-height: 1.45; }
  .toolbar { position: sticky; top: 0; z-index: 10; background: #0f766e; color: #fff; padding: 10px 18px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .toolbar button { background: #fff; color: #0f766e; border: 0; border-radius: 8px; padding: 8px 14px; font-weight: 700; cursor: pointer; font-size: 13px; }
  .sheet { max-width: 820px; margin: 18px auto; background: #fff; padding: 26px 30px; border: 1px solid #cbd5e1; border-radius: 10px; box-shadow: 0 2px 10px rgba(15,23,42,.06); }
  .sheet-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; border-bottom: 3px solid #0f766e; padding-bottom: 12px; margin-bottom: 14px; }
  .eyebrow { font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #0f766e; }
  h1 { margin: 3px 0; font-size: 20px; line-height: 1.2; color: #0f172a; }
  .sub { font-size: 11px; color: #475569; }
  .badge { background: #f0fdfa; border: 2px solid #0f766e; color: #0f766e; font-weight: 800; font-size: 10px; text-align: center; padding: 6px 10px; border-radius: 8px; letter-spacing: .06em; white-space: nowrap; }
  .student-bar { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 12px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 12px; margin-bottom: 14px; font-size: 11px; font-weight: 600; }
  .student-bar span { display: inline-block; border-bottom: 1px solid #64748b; width: 65%; }
  .sec { margin-bottom: 14px; }
  h3 { margin: 0 0 6px; font-size: 13px; text-transform: uppercase; letter-spacing: .04em; color: #0f766e; border-bottom: 1px solid #e2e8f0; padding-bottom: 3px; }
  .box { border: 1px solid #cbd5e1; background: #f8fafc; border-radius: 8px; padding: 9px 12px; margin-bottom: 8px; }
  .box-title { font-weight: 700; margin-bottom: 4px; color: #0f172a; }
  .muted { color: #475569; font-weight: 400; font-size: 11px; }
  .es { color: #475569; font-style: italic; font-size: 11px; }
  .line { margin: 4px 0; }
  table { width: 100%; border-collapse: collapse; font-size: 11px; }
  th, td { border: 1px solid #cbd5e1; padding: 5px 7px; text-align: left; vertical-align: top; }
  th { background: #0f766e; color: #fff; font-size: 10px; text-transform: uppercase; letter-spacing: .04em; }
  tbody tr:nth-child(even) { background: #f8fafc; }
  .sched-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .sched-box { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px; font-size: 11px; }
  .sched-box p { margin: 4px 0 0; color: #334155; }
  .ref-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px 10px; font-size: 11px; }
  .ref-item { border: 1px solid #e2e8f0; background: #f8fafc; border-radius: 5px; padding: 3px 6px; }
  .tag { display: inline-block; font-size: 9px; font-weight: 700; text-transform: uppercase; background: #ccfbf1; color: #115e59; padding: 1px 6px; border-radius: 4px; margin-right: 4px; }
  .qlist { margin: 0; padding-left: 18px; }
  .qlist li { margin-bottom: 8px; }
  .opts { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2px 12px; margin-top: 3px; font-size: 11px; }
  .ans { font-weight: 700; color: #0f766e; background: #f0fdfa; border-radius: 4px; padding: 1px 5px; }
  .ans-line { margin: 6px 0 0; padding: 6px 8px; background: #f0fdfa; border-left: 3px solid #0f766e; font-size: 11px; }
  .exp { margin: 3px 0 0; font-size: 10px; color: #115e59; }
  .write-lines div { border-bottom: 1px dashed #94a3b8; height: 22px; }
  footer { margin-top: 16px; padding-top: 8px; border-top: 1px solid #cbd5e1; font-size: 10px; color: #64748b; text-align: center; }
  .avoid-break { break-inside: avoid; page-break-inside: avoid; }
  @media print {
    body { background: #fff; font-size: 10.5px; }
    .toolbar { display: none !important; }
    .sheet { max-width: none; margin: 0; padding: 0; border: 0; border-radius: 0; box-shadow: none; }
    .page-break { break-before: page; page-break-before: always; }
  }
</style>
</head>
<body>
  <div class="toolbar">
    <div><strong>${escapeHtml(docTitle)}</strong> · ${sheets.length} study sheet${sheets.length > 1 ? 's' : ''} ready to print or save as PDF</div>
    <button onclick="window.print()">Print / Save as PDF</button>
  </div>
  ${sheets.map(renderSheet).join('')}
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}
