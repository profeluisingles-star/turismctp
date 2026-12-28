import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Home,
  Loader2,
  Moon,
  ShieldCheck,
  Square,
  Sun,
  Type,
  Volume2,
  X,
} from 'lucide-react';
import { Grade10Capstone } from './components/Grade10Capstone';
import { GradeView } from './components/GradeView';
import { Header } from './components/Header';
import type { AppView } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { HomeHub } from './components/HomeHub';
import { HtmlTopicViewer } from './components/HtmlTopicViewer';
import { MemoryView, VocabularyView } from './components/Hour1Views';
import { DialoguesView, LanguageView, SentencesView, SpellingView } from './components/Hour2Views';
import { QuizView, SimulationView } from './components/Hour3Views';
import { BookPagesView, BookingView, BooksView, SummaryView, WritingView } from './components/Hour4Views';
import { CentersView } from './components/CentersView';
import { InteractiveUnitModule } from './components/InteractiveUnitModule';
import { StudySheetView } from './components/StudySheetView';
import { TeacherDashboard } from './components/TeacherDashboard';
import { TopicsHub } from './components/TopicsHub';
import { Unit1SubtopicHub } from './components/Unit1SubtopicHub';
import type { Unit1Selection } from './components/Unit1SubtopicHub';
import { Unit1SubtopicModule } from './components/Unit1SubtopicModule';
import { Unit2Module } from './components/Unit2Module';
import { UnitSubtopicHub } from './components/UnitSubtopicHub';
import { TeacherAuthGate } from './components/TeacherAuthGate';
import { UnitSubtopicModule } from './components/UnitSubtopicModule';
import { CheckpointCard } from './components/shared/CheckpointCard';
import { HOUR_META, TAB_TO_HOUR } from './data/content';
import type { GradeLevel } from './data/curriculum';
import { GRADE11_SUBTOPICS, GRADE11_UNIT_SUBTOPIC_IDS } from './data/grade11SubtopicsU34';
import { GRADE11_UNITS } from './data/grade11UnitsData';
import { GRADE12_SUBTOPICS, GRADE12_UNIT_SUBTOPIC_IDS } from './data/grade12SubtopicsU3';
import { GRADE12_UNITS } from './data/grade12UnitsData';
import { UNIT1_SUBTOPICS } from './data/unit1SubtopicsData';
import type { Unit1SubtopicId } from './data/unit1SubtopicsData';
import { UNIT2_SUBTOPIC_ORDER, UNIT2_SUBTOPICS } from './data/unit2SubtopicsData';
import type { ExtendedSubtopicId } from './data/unit2SubtopicsData';
import { UNIT3_GRADE10 } from './data/unit3Grade10Data';
import { UNIT3_SUBTOPIC_ORDER, UNIT3_SUBTOPICS } from './data/unit3SubtopicsData';
import type { BookingRecord, HourNumber, ProgressData, TabId } from './types/academy';
import type { InteractiveUnitContent } from './types/unitModule';
import type { AudioState, PlaybackRate } from './utils/audio';
import { audioEngine } from './utils/audio';
import {
  REQUIRED_PROGRESS_KEYS,
  countCompletedSteps,
  loadProgress,
  saveProgress,
} from './utils/storage';
import { isTeacherSessionActive, setTeacherSessionActive } from './utils/teacherAuth';
import type { StudentRecord, TeacherState } from './utils/teacherStore';
import { loadTeacherState, saveTeacherState } from './utils/teacherStore';
import type { ImportedHtmlTopic } from './utils/topicStore';
import {
  deleteImportedTopic,
  listImportedTopics,
  saveImportedTopic,
} from './utils/topicStore';

const TAB_DONE_KEY: Partial<Record<TabId, string>> = {
  Vocabulary: 'Vocabulary',
  Memory: 'Memory',
  'Checkpoint 1': 'c1',
  Dialogues: 'Dialogues',
  Spelling: 'Spelling',
  Sentences: 'Sentences',
  'Checkpoint 2': 'c2',
  Quiz: 'Quiz',
  Simulation: 'Simulation',
  'Checkpoint 3': 'c3',
  Booking: 'Booking',
  Writing: 'Writing',
  Summary: 'c4',
};

const EXTRA_INTERACTIVE_UNITS: Record<string, InteractiveUnitContent> = {
  'g10-u3': UNIT3_GRADE10,
  ...GRADE11_UNITS,
  ...GRADE12_UNITS,
};

export default function App() {
  const [progress, setProgress] = useState<ProgressData>(() => loadProgress());
  const [teacherState, setTeacherState] = useState<TeacherState>(() => loadTeacherState());
  const [view, setView] = useState<AppView>('home');
  const [activeGrade, setActiveGrade] = useState<GradeLevel>(10);
  const [activeUnitId, setActiveUnitId] = useState<string | null>(null);
  const [unit1Selection, setUnit1Selection] = useState<Unit1Selection>('hub');
  const [unit2Selection, setUnit2Selection] = useState<'hub' | 't4' | 't5' | 't6' | 'core'>('hub');
  const [unit3Selection, setUnit3Selection] = useState<'hub' | 't7' | 't8' | 't9' | 'core'>('hub');
  const [g11Selection, setG11Selection] = useState<'hub' | 't10' | 't11' | 't12' | 't13' | 't14' | 't15' | 't16' | 't17' | 'core'>('hub');
  const [g12Selection, setG12Selection] = useState<'hub' | 't18' | 't19' | 't20' | 't21' | 't22' | 't23' | 't24' | 't25' | 't26' | 'core'>('hub');
  const [teacherAuthed, setTeacherAuthed] = useState<boolean>(() => isTeacherSessionActive());
  const [activeStudentId, setActiveStudentId] = useState<string | null>(() => {
    try {
      return localStorage.getItem('tea_active_student_id');
    } catch {
      return null;
    }
  });
  const [importedTopics, setImportedTopics] = useState<ImportedHtmlTopic[]>([]);
  const [activeHtmlTopic, setActiveHtmlTopic] = useState<ImportedHtmlTopic | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>('Vocabulary');
  const [audioState, setAudioState] = useState<AudioState>(() => audioEngine.getState());
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('tea_theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [largeText, setLargeText] = useState<boolean>(() => {
    try {
      return localStorage.getItem('tea_large_text') === '1';
    } catch {
      return false;
    }
  });

  const activeHour = TAB_TO_HOUR[activeTab];
  const completedCount = useMemo(() => countCompletedSteps(progress), [progress]);
  const totalSteps = REQUIRED_PROGRESS_KEYS.length;
  const activeStudent: StudentRecord | null = useMemo(
    () => teacherState.students.find((s) => s.id === activeStudentId) ?? null,
    [teacherState.students, activeStudentId]
  );

  const completedHours = useMemo<Record<HourNumber, boolean>>(
    () => ({
      1: HOUR_META[1].requiredKeys.every((k) => Boolean(progress.done[k])),
      2: HOUR_META[2].requiredKeys.every((k) => Boolean(progress.done[k])),
      3: HOUR_META[3].requiredKeys.every((k) => Boolean(progress.done[k])),
      4: HOUR_META[4].requiredKeys.every((k) => Boolean(progress.done[k])),
    }),
    [progress.done]
  );

  useEffect(() => audioEngine.subscribe(setAudioState), []);

  useEffect(() => {
    void listImportedTopics().then(setImportedTopics);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('tea_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.classList.toggle('text-large', largeText);
    try {
      localStorage.setItem('tea_large_text', largeText ? '1' : '0');
    } catch {
      // ignore
    }
  }, [largeText]);

  const updateProgress = (updater: (prev: ProgressData) => ProgressData) => {
    const next = updater(progress);
    setProgress(next);
    saveProgress(next);
    if (activeStudentId) {
      const updatedTeacher: TeacherState = {
        ...teacherState,
        studentProgress: {
          ...teacherState.studentProgress,
          [activeStudentId]: {
            done: next.done,
            masteredWords: next.masteredWords,
            updatedAt: new Date().toISOString(),
          },
        },
      };
      setTeacherState(updatedTeacher);
      saveTeacherState(updatedTeacher);
    }
  };

  const updateTeacherState = (next: TeacherState) => {
    setTeacherState(next);
    saveTeacherState(next);
  };

  const markDone = (key: string) => {
    updateProgress((prev) => {
      if (prev.done[key]) return prev;
      return { ...prev, done: { ...prev.done, [key]: true } };
    });
  };

  const goToView = (next: AppView) => {
    audioEngine.stop();
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openGrade = (grade: GradeLevel) => {
    setActiveGrade(grade);
    goToView('grade');
  };

  const openUnitById = (unitId: string) => {
    audioEngine.stop();
    if (unitId === 'g10-u1') {
      setActiveGrade(10);
      setActiveUnitId(null);
      setUnit1Selection('hub');
      goToView('unit1');
      return;
    }
    if (unitId === 'g10-u2') {
      setActiveGrade(10);
      setActiveUnitId(null);
      setUnit2Selection('hub');
      goToView('unit2');
      return;
    }
    if (unitId === 'g10-u3') {
      setActiveGrade(10);
      setActiveUnitId('g10-u3');
      setUnit3Selection('hub');
      goToView('unit-module');
      return;
    }
    const target = EXTRA_INTERACTIVE_UNITS[unitId];
    if (target) {
      setActiveGrade(target.grade);
      setActiveUnitId(unitId);
      if (unitId === 'g11-u1' || unitId === 'g11-u2' || unitId === 'g11-u3' || unitId === 'g11-u4') {
        setG11Selection('hub');
      } else if (unitId === 'g12-u1' || unitId === 'g12-u2' || unitId === 'g12-u3') {
        setG12Selection('hub');
      }
      goToView('unit-module');
    }
  };

  const openUnit1Subtopic = (subId: Unit1SubtopicId) => {
    audioEngine.stop();
    setActiveGrade(10);
    setActiveUnitId(null);
    setUnit1Selection(subId);
    goToView('unit1');
  };

  const openG10Subtopic = (subId: ExtendedSubtopicId) => {
    audioEngine.stop();
    setActiveGrade(10);
    if (subId === 't4' || subId === 't5' || subId === 't6') {
      setActiveUnitId(null);
      setUnit2Selection(subId);
      goToView('unit2');
    } else if (subId === 't7' || subId === 't8' || subId === 't9') {
      setActiveUnitId('g10-u3');
      setUnit3Selection(subId);
      goToView('unit-module');
    }
  };

  const openG11Subtopic = (subId: 't10' | 't11' | 't12' | 't13' | 't14' | 't15' | 't16' | 't17') => {
    audioEngine.stop();
    const sub = GRADE11_SUBTOPICS[subId];
    setActiveGrade(11);
    setActiveUnitId(sub.unitId);
    setG11Selection(subId);
    goToView('unit-module');
  };

  const openG12Subtopic = (subId: 't18' | 't19' | 't20' | 't21' | 't22' | 't23' | 't24' | 't25' | 't26') => {
    audioEngine.stop();
    const sub = GRADE12_SUBTOPICS[subId];
    setActiveGrade(12);
    setActiveUnitId(sub.unitId);
    setG12Selection(subId);
    goToView('unit-module');
  };

  const navigateToTab = (tab: TabId) => {
    setActiveGrade(10);
    setUnit1Selection('core');
    setView('unit1');
    setActiveHtmlTopic(null);
    if (tab !== activeTab) {
      audioEngine.stop();
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHour = (hour: HourNumber) => {
    navigateToTab(HOUR_META[hour].tabs[0]);
  };

  const openHtmlTopic = (topic: ImportedHtmlTopic) => {
    audioEngine.stop();
    setActiveHtmlTopic(topic);
    setView('html-topic');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddTopics = async (newTopics: ImportedHtmlTopic[]) => {
    for (const t of newTopics) await saveImportedTopic(t);
    setImportedTopics(await listImportedTopics());
  };

  const handleUpdateTopic = async (topic: ImportedHtmlTopic) => {
    await saveImportedTopic(topic);
    setImportedTopics(await listImportedTopics());
    if (activeHtmlTopic?.id === topic.id) setActiveHtmlTopic(topic);
  };

  const handleDeleteTopic = async (id: string) => {
    await deleteImportedTopic(id);
    setImportedTopics(await listImportedTopics());
    if (activeHtmlTopic?.id === id) {
      setActiveHtmlTopic(null);
      setView('topics');
    }
  };

  const handleToggleMastered = (wordId: string) => {
    updateProgress((prev) => ({
      ...prev,
      masteredWords: { ...prev.masteredWords, [wordId]: !prev.masteredWords[wordId] },
    }));
  };

  const handleMemoryComplete = (moves: number) => {
    updateProgress((prev) => ({
      ...prev,
      bestMemoryMoves:
        typeof prev.bestMemoryMoves === 'number' ? Math.min(prev.bestMemoryMoves, moves) : moves,
      done: { ...prev.done, Memory: true },
    }));
  };

  const handleSpellingSuccess = (nextStreak: number) => {
    updateProgress((prev) => ({
      ...prev,
      spellingStreak: nextStreak,
      done: { ...prev.done, Spelling: true },
    }));
  };

  const handleQuizComplete = (score: number, total: number) => {
    updateProgress((prev) => ({
      ...prev,
      quiz: typeof prev.quiz === 'number' ? Math.max(prev.quiz, score) : score,
      quizTotal: total,
      done: { ...prev.done, Quiz: true },
    }));
  };

  const handleConfirmBooking = (record: BookingRecord) => {
    updateProgress((prev) => ({
      ...prev,
      booking: record,
      bk: record.summaryText,
      done: { ...prev.done, Booking: true },
    }));
  };

  const handleMessageChange = (text: string) => {
    const words = (text.match(/\S+/g) || []).length;
    const hitGoal = words >= 50 && words <= 70;
    updateProgress((prev) => ({
      ...prev,
      msg: text,
      done: hitGoal ? { ...prev.done, Writing: true } : prev.done,
    }));
  };

  const handleCheckpointSelect = (hour: HourNumber, choice: 'yes' | 'practice' | 'help') => {
    updateProgress((prev) => ({
      ...prev,
      checkpoints: { ...prev.checkpoints, [hour]: choice },
      done: { ...prev.done, [`c${hour}`]: true },
    }));
  };

  const handleCheckpointNote = (hour: HourNumber, text: string) => {
    updateProgress((prev) => ({
      ...prev,
      checkpointNotes: { ...prev.checkpointNotes, [hour]: text },
    }));
  };

  const handleAudioRateChange = (rate: PlaybackRate) => {
    audioEngine.setRate(rate);
  };

  const handleLoginCode = (rawCode: string): { ok: boolean; message: string } => {
    const normalized = rawCode.replace(/[^A-Z0-9]/gi, '').toUpperCase();
    if (normalized.length < 5) {
      return { ok: false, message: 'Ingrese el código de 5 caracteres entregado por Mr. Picado.' };
    }
    const found = teacherState.students.find(
      (s) => s.accessCode.replace(/[^A-Z0-9]/gi, '').toUpperCase() === normalized
    );
    if (!found) {
      return { ok: false, message: 'Código no encontrado en la lista de estudiantes de este navegador.' };
    }
    setActiveStudentId(found.id);
    setActiveGrade(found.grade);
    try {
      localStorage.setItem('tea_active_student_id', found.id);
    } catch {
      // ignore
    }
    if (found.accommodations.largeText) setLargeText(true);
    const savedSnap = teacherState.studentProgress?.[found.id];
    setProgress((prev) => {
      const next: ProgressData = {
        ...prev,
        name: found.name,
        done: savedSnap ? savedSnap.done : {},
        masteredWords: savedSnap ? savedSnap.masteredWords : {},
      };
      saveProgress(next);
      return next;
    });
    goToView('grade');
    return { ok: true, message: `Signed in as ${found.name} (${found.grade}th Grade · ${found.group}).` };
  };

  const handleLogoutStudent = () => {
    setActiveStudentId(null);
    try {
      localStorage.removeItem('tea_active_student_id');
    } catch {
      // ignore
    }
  };

  const handleLogoutAll = () => {
    setTeacherSessionActive(false);
    setTeacherAuthed(false);
    handleLogoutStudent();
    goToView('home');
  };

  return (
    <div className="min-h-screen bg-[#F6F5F0] text-slate-900 transition-colors dark:bg-[#0B1211] dark:text-slate-100">
      <Header
        view={view}
        teacherAuthed={teacherAuthed}
        studentGrade={activeStudent?.grade ?? null}
        onGoHome={() => goToView('home')}
        onOpenGrade={openGrade}
        onOpenCenters={() => goToView('centers')}
        onOpenTeacher={() => goToView('teacher')}
        onLogoutAll={handleLogoutAll}
      />

      <main className="mx-auto max-w-6xl px-4 pt-5 pb-10 sm:px-6 lg:pb-12">
        {view === 'home' && (
          <HomeHub
            activeStudent={activeStudent}
            teacherAuthed={teacherAuthed}
            onLoginCode={handleLoginCode}
            onLogoutStudent={handleLogoutStudent}
            onOpenGrade={openGrade}
            onOpenTeacher={() => goToView('teacher')}
          />
        )}

        {view === 'grade' && (
          <GradeView
            grade={activeGrade}
            lockedUnitIds={teacherState.lockedUnitIds}
            lockedActivityIds={teacherState.lockedActivityIds}
            calendar={teacherState.calendar}
            onOpenUnit={openUnitById}
            onOpenUnit1Subtopic={openUnit1Subtopic}
            onOpenG10Subtopic={openG10Subtopic}
            onOpenG11Subtopic={openG11Subtopic}
            onOpenG12Subtopic={openG12Subtopic}
            onOpenHtmlTopics={() => goToView('topics')}
            onOpenStudySheets={(g) => {
              setActiveGrade(g);
              goToView('study-sheets');
            }}
            onOpenCapstone={() => {
              setActiveGrade(10);
              goToView('g10-capstone');
            }}
          />
        )}

        {view === 'study-sheets' && (
          <StudySheetView
            grade={activeGrade}
            onChangeGrade={(g) => setActiveGrade(g)}
            onBack={() => openGrade(activeGrade)}
          />
        )}

        {view === 'g10-capstone' && (
          <Grade10Capstone
            onBack={() => openGrade(10)}
            onOpenUnit={openUnitById}
            doneFlags={progress.done}
            masteredWords={progress.masteredWords}
            studentName={activeStudent?.name || progress.name || ''}
            studentGroup={activeStudent?.group || ''}
          />
        )}

        {view === 'centers' && (
          <CentersView
            onLaunchUnit1Tab={(tab) => navigateToTab(tab)}
            onLaunchUnit2={() => goToView('unit2')}
            onOpenUnit={openUnitById}
          />
        )}

        {view === 'topics' && (
          <TopicsHub
            topics={importedTopics}
            topic1Completed={completedCount}
            topic1Total={totalSteps}
            onOpenTopic1={() => goToView('unit1')}
            onOpenHtmlTopic={openHtmlTopic}
            onAddTopics={handleAddTopics}
            onUpdateTopic={handleUpdateTopic}
            onDeleteTopic={handleDeleteTopic}
          />
        )}

        {view === 'html-topic' && activeHtmlTopic && (
          <HtmlTopicViewer topic={activeHtmlTopic} onBack={() => goToView('topics')} />
        )}

        {view === 'teacher' && (
          !teacherAuthed ? (
            <TeacherAuthGate
              onAuthenticated={() => {
                setTeacherSessionActive(true);
                setTeacherAuthed(true);
              }}
            />
          ) : (
            <TeacherDashboard
              state={teacherState}
              onChange={updateTeacherState}
              onOpenStudySheets={(g) => {
                setActiveGrade(g);
                goToView('study-sheets');
              }}
              onOpenGrade={openGrade}
              onOpenCenters={() => goToView('centers')}
              onLogout={() => {
                setTeacherSessionActive(false);
                setTeacherAuthed(false);
              }}
            />
          )
        )}

        {view === 'unit2' && unit2Selection === 'hub' && (
          <UnitSubtopicHub
            unitLabel="10th Grade · Unit 2"
            title="Foods and Drinks"
            subtitle="Divided into three focused 10-hour sub-topics (Day 1: 4 h · Day 2: 4 h · Day 3: 2 h) aligned to the official MEP Annual Plan — plus your full interactive Fogón Tronadora menu & billing lab."
            subtopics={UNIT2_SUBTOPIC_ORDER.map((id) => UNIT2_SUBTOPICS[id])}
            doneFlags={progress.done}
            lockedActivityIds={teacherState.lockedActivityIds}
            overviewPackTitle="Fogón Tronadora Menu, Billing & Reading Pack"
            overviewPackDescription="All 48 hospitality terms, 3 service dialogues, interactive menu cart with 10% service + 13% IVA, menu comparison table, reading, dictation, and 12-question quiz."
            onSelectSubtopic={(id) => {
              if (id === 't4' || id === 't5' || id === 't6') {
                audioEngine.stop();
                setUnit2Selection(id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            onOpenOverviewPack={() => {
              audioEngine.stop();
              setUnit2Selection('core');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBackToGrade={() => openGrade(10)}
          />
        )}

        {view === 'unit2' && (unit2Selection === 't4' || unit2Selection === 't5' || unit2Selection === 't6') && (
          <UnitSubtopicModule
            key={unit2Selection}
            data={UNIT2_SUBTOPICS[unit2Selection]}
            masteredWords={progress.masteredWords}
            doneFlags={progress.done}
            studentName={activeStudent?.name || progress.name || ''}
            studentGroup={activeStudent?.group || ''}
            onToggleMastered={handleToggleMastered}
            onMarkProgress={markDone}
            onBackToHub={() => {
              audioEngine.stop();
              setUnit2Selection('hub');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'unit2' && unit2Selection === 'core' && (
          <Unit2Module
            onBack={() => {
              audioEngine.stop();
              setUnit2Selection('hub');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            masteredWords={progress.masteredWords}
            doneFlags={progress.done}
            studentName={activeStudent?.name || progress.name || ''}
            studentGroup={activeStudent?.group || ''}
            onToggleMastered={handleToggleMastered}
            onMarkUnit2Progress={markDone}
          />
        )}

        {view === 'unit-module' && activeUnitId === 'g10-u3' && unit3Selection === 'hub' && (
          <UnitSubtopicHub
            unitLabel="10th Grade · Unit 3"
            title="Special Events"
            subtitle="Divided into three focused 10-hour sub-topics (Day 1: 4 h · Day 2: 4 h · Day 3: 2 h) aligned to the official MEP Annual Plan — plus your full integrated Special Events pack."
            subtopics={UNIT3_SUBTOPIC_ORDER.map((id) => UNIT3_SUBTOPICS[id])}
            doneFlags={progress.done}
            lockedActivityIds={teacherState.lockedActivityIds}
            overviewPackTitle="Special Events Integrated Pack (All Topics 7–9)"
            overviewPackDescription="42 event & tourism terms, 3 dialogues, coordinator checklist, 12-question quiz, 4 simulations, invitation writing task, and evidence report."
            onSelectSubtopic={(id) => {
              if (id === 't7' || id === 't8' || id === 't9') {
                audioEngine.stop();
                setUnit3Selection(id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            onOpenOverviewPack={() => {
              audioEngine.stop();
              setUnit3Selection('core');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBackToGrade={() => openGrade(10)}
          />
        )}

        {view === 'unit-module' && activeUnitId === 'g10-u3' && (unit3Selection === 't7' || unit3Selection === 't8' || unit3Selection === 't9') && (
          <UnitSubtopicModule
            key={unit3Selection}
            data={UNIT3_SUBTOPICS[unit3Selection]}
            masteredWords={progress.masteredWords}
            doneFlags={progress.done}
            studentName={activeStudent?.name || progress.name || ''}
            studentGroup={activeStudent?.group || ''}
            onToggleMastered={handleToggleMastered}
            onMarkProgress={markDone}
            onBackToHub={() => {
              audioEngine.stop();
              setUnit3Selection('hub');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'unit-module' &&
          activeUnitId &&
          (activeUnitId === 'g11-u1' || activeUnitId === 'g11-u2' || activeUnitId === 'g11-u3' || activeUnitId === 'g11-u4') &&
          g11Selection === 'hub' && (() => {
            const g11Unit = GRADE11_UNITS[activeUnitId];
            const subIds = GRADE11_UNIT_SUBTOPIC_IDS[activeUnitId];
            return (
              <UnitSubtopicHub
                unitLabel={`11th Grade · Unit ${g11Unit.unitNumber}`}
                title={g11Unit.title}
                subtitle={`Organized into ${subIds.length} focused 5-hour sub-topic(s) matching your 2 hours/week schedule (Week 1: 2 h · Week 2: 2 h · Week 3: 1 h) — plus your preserved integrated unit pack.`}
                backLabel="11th Grade"
                hoursBanner={`${g11Unit.hours} Curricular Hours · 2 Hours per Week`}
                subtopics={subIds.map((id) => GRADE11_SUBTOPICS[id])}
                doneFlags={progress.done}
                lockedActivityIds={teacherState.lockedActivityIds}
                overviewPackTitle={`${g11Unit.title} — Full Integrated Unit Pack`}
                overviewPackDescription={g11Unit.summary}
                onSelectSubtopic={(id) => {
                  if (id in GRADE11_SUBTOPICS) {
                    audioEngine.stop();
                    setG11Selection(id as 't10' | 't11' | 't12' | 't13' | 't14' | 't15' | 't16' | 't17');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                onOpenOverviewPack={() => {
                  audioEngine.stop();
                  setG11Selection('core');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onBackToGrade={() => openGrade(11)}
              />
            );
          })()}

        {view === 'unit-module' &&
          activeUnitId &&
          (activeUnitId === 'g11-u1' || activeUnitId === 'g11-u2' || activeUnitId === 'g11-u3' || activeUnitId === 'g11-u4') &&
          g11Selection !== 'hub' &&
          g11Selection !== 'core' &&
          GRADE11_SUBTOPICS[g11Selection] && (
            <UnitSubtopicModule
              key={g11Selection}
              data={GRADE11_SUBTOPICS[g11Selection]}
              masteredWords={progress.masteredWords}
              doneFlags={progress.done}
              studentName={activeStudent?.name || progress.name || ''}
              studentGroup={activeStudent?.group || ''}
              onToggleMastered={handleToggleMastered}
              onMarkProgress={markDone}
              onBackToHub={() => {
                audioEngine.stop();
                setG11Selection('hub');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

        {view === 'unit-module' &&
          activeUnitId &&
          (activeUnitId === 'g12-u1' || activeUnitId === 'g12-u2' || activeUnitId === 'g12-u3') &&
          g12Selection === 'hub' && (() => {
            const g12Unit = GRADE12_UNITS[activeUnitId];
            const subIds = GRADE12_UNIT_SUBTOPIC_IDS[activeUnitId];
            return (
              <UnitSubtopicHub
                unitLabel={`12th Grade · Unit ${g12Unit.unitNumber}`}
                title={g12Unit.title}
                subtitle={`Organized into ${subIds.length} focused 10-hour sub-topics matching your 4 hours/week schedule (Day 1: 4 h · Day 2: 4 h · Day 3: 2 h) — plus your preserved integrated unit pack.`}
                backLabel="12th Grade"
                hoursBanner={`${g12Unit.hours} Curricular Hours · 4 Hours per Week`}
                subtopics={subIds.map((id) => GRADE12_SUBTOPICS[id])}
                doneFlags={progress.done}
                lockedActivityIds={teacherState.lockedActivityIds}
                overviewPackTitle={`${g12Unit.title} — Full Integrated Unit Pack`}
                overviewPackDescription={g12Unit.summary}
                onSelectSubtopic={(id) => {
                  if (id in GRADE12_SUBTOPICS) {
                    audioEngine.stop();
                    setG12Selection(id as 't18' | 't19' | 't20' | 't21' | 't22' | 't23' | 't24' | 't25' | 't26');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                onOpenOverviewPack={() => {
                  audioEngine.stop();
                  setG12Selection('core');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onBackToGrade={() => openGrade(12)}
              />
            );
          })()}

        {view === 'unit-module' &&
          activeUnitId &&
          (activeUnitId === 'g12-u1' || activeUnitId === 'g12-u2' || activeUnitId === 'g12-u3') &&
          g12Selection !== 'hub' &&
          g12Selection !== 'core' &&
          GRADE12_SUBTOPICS[g12Selection] && (
            <UnitSubtopicModule
              key={g12Selection}
              data={GRADE12_SUBTOPICS[g12Selection]}
              masteredWords={progress.masteredWords}
              doneFlags={progress.done}
              studentName={activeStudent?.name || progress.name || ''}
              studentGroup={activeStudent?.group || ''}
              onToggleMastered={handleToggleMastered}
              onMarkProgress={markDone}
              onBackToHub={() => {
                audioEngine.stop();
                setG12Selection('hub');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

        {view === 'unit-module' &&
          activeUnitId &&
          EXTRA_INTERACTIVE_UNITS[activeUnitId] &&
          (activeUnitId !== 'g10-u3' || unit3Selection === 'core') &&
          (!(activeUnitId === 'g11-u1' || activeUnitId === 'g11-u2' || activeUnitId === 'g11-u3' || activeUnitId === 'g11-u4') ||
            g11Selection === 'core') &&
          (!(activeUnitId === 'g12-u1' || activeUnitId === 'g12-u2' || activeUnitId === 'g12-u3') ||
            g12Selection === 'core') && (
            <InteractiveUnitModule
              key={activeUnitId}
              unit={EXTRA_INTERACTIVE_UNITS[activeUnitId]}
              masteredWords={progress.masteredWords}
              doneFlags={progress.done}
              studentName={activeStudent?.name || progress.name || ''}
              studentGroup={activeStudent?.group || ''}
              onToggleMastered={handleToggleMastered}
              onMarkProgress={markDone}
              onBack={() => {
                if (activeUnitId === 'g10-u3') {
                  audioEngine.stop();
                  setUnit3Selection('hub');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else if (activeUnitId === 'g11-u1' || activeUnitId === 'g11-u2' || activeUnitId === 'g11-u3' || activeUnitId === 'g11-u4') {
                  audioEngine.stop();
                  setG11Selection('hub');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else if (activeUnitId === 'g12-u1' || activeUnitId === 'g12-u2' || activeUnitId === 'g12-u3') {
                  audioEngine.stop();
                  setG12Selection('hub');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  openGrade(EXTRA_INTERACTIVE_UNITS[activeUnitId].grade);
                }
              }}
            />
          )}

        {view === 'unit1' && unit1Selection === 'hub' && (
          <Unit1SubtopicHub
            doneFlags={progress.done}
            lockedActivityIds={teacherState.lockedActivityIds}
            onSelect={(target) => {
              audioEngine.stop();
              setUnit1Selection(target);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBackToGrade={() => openGrade(10)}
          />
        )}

        {view === 'unit1' && (unit1Selection === 't1' || unit1Selection === 't2' || unit1Selection === 't3') && (
          <Unit1SubtopicModule
            key={unit1Selection}
            data={UNIT1_SUBTOPICS[unit1Selection]}
            masteredWords={progress.masteredWords}
            doneFlags={progress.done}
            studentName={activeStudent?.name || progress.name || ''}
            studentGroup={activeStudent?.group || ''}
            onToggleMastered={handleToggleMastered}
            onMarkProgress={markDone}
            onBackToHub={() => {
              audioEngine.stop();
              setUnit1Selection('hub');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'unit1' && unit1Selection === 'core' && (
          <>
            <div className="no-print mb-3 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  audioEngine.stop();
                  setUnit1Selection('hub');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-teal-600 dark:border-slate-700 dark:bg-[#111C1A] dark:text-slate-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Unit 1 · All 3 Sub-Topics</span>
              </button>
              <div className="flex gap-1.5">
                {([1, 2, 3, 4] as HourNumber[]).map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => navigateToHour(h)}
                    className={`min-h-[36px] rounded-lg px-2.5 text-xs font-semibold transition ${
                      activeHour === h
                        ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                        : 'bg-white text-slate-600 hover:bg-stone-100 dark:bg-[#111C1A] dark:text-slate-300'
                    }`}
                  >
                    H{h}
                  </button>
                ))}
              </div>
            </div>

            <HeroBanner
              activeHour={activeHour}
              studentName={progress.name || ''}
              onNameChange={(name) => updateProgress((prev) => ({ ...prev, name }))}
              completedCount={completedCount}
              totalSteps={totalSteps}
              darkMode={darkMode}
              onToggleDark={() => setDarkMode((d) => !d)}
              largeText={largeText}
              onToggleLargeText={() => setLargeText((l) => !l)}
              audioRate={audioState.rate}
              onAudioRateChange={handleAudioRateChange}
              onJumpToHour={navigateToHour}
              completedHours={completedHours}
            />

            {/* Active Hour Sub-Tab Bar */}
            <div
              className="no-print no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1"
              role="tablist"
              aria-label={`${HOUR_META[activeHour].title} activities`}
            >
              {HOUR_META[activeHour].tabs.map((tab) => {
                const active = activeTab === tab;
                const doneKey = TAB_DONE_KEY[tab];
                const isDone = doneKey ? Boolean(progress.done[doneKey]) : false;

                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => navigateToTab(tab)}
                    className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-4 text-sm font-semibold transition active:scale-[0.98] ${
                      active
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                        : 'border-stone-200 bg-white text-slate-700 hover:border-teal-500/60 dark:border-emerald-950/70 dark:bg-[#111C1A] dark:text-slate-200'
                    }`}
                  >
                    <span>{tab}</span>
                    {isDone && (
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${
                          active
                            ? 'text-emerald-300 dark:text-slate-950'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {activeTab === 'Vocabulary' && (
              <VocabularyView
                masteredWords={progress.masteredWords}
                onToggleMastered={handleToggleMastered}
                onMarkDone={() => markDone('Vocabulary')}
                audioState={audioState}
              />
            )}

            {activeTab === 'Memory' && (
              <MemoryView bestMoves={progress.bestMemoryMoves} onComplete={handleMemoryComplete} />
            )}

            {activeTab === 'Checkpoint 1' && (
              <CheckpointCard
                hour={1}
                value={progress.checkpoints[1]}
                note={progress.checkpointNotes[1] || ''}
                onSelect={(c) => handleCheckpointSelect(1, c)}
                onNoteChange={(t) => handleCheckpointNote(1, t)}
                onNextHour={() => navigateToHour(2)}
              />
            )}

            {activeTab === 'Language' && <LanguageView audioState={audioState} />}

            {activeTab === 'Dialogues' && (
              <DialoguesView onMarkDone={() => markDone('Dialogues')} audioState={audioState} />
            )}

            {activeTab === 'Spelling' && (
              <SpellingView streak={progress.spellingStreak || 0} onSuccess={handleSpellingSuccess} />
            )}

            {activeTab === 'Sentences' && <SentencesView onMarkDone={() => markDone('Sentences')} />}

            {activeTab === 'Checkpoint 2' && (
              <CheckpointCard
                hour={2}
                value={progress.checkpoints[2]}
                note={progress.checkpointNotes[2] || ''}
                onSelect={(c) => handleCheckpointSelect(2, c)}
                onNoteChange={(t) => handleCheckpointNote(2, t)}
                onNextHour={() => navigateToHour(3)}
              />
            )}

            {activeTab === 'Quiz' && (
              <QuizView bestScore={progress.quiz} onComplete={handleQuizComplete} />
            )}

            {activeTab === 'Simulation' && <SimulationView onComplete={() => markDone('Simulation')} />}

            {activeTab === 'Checkpoint 3' && (
              <CheckpointCard
                hour={3}
                value={progress.checkpoints[3]}
                note={progress.checkpointNotes[3] || ''}
                onSelect={(c) => handleCheckpointSelect(3, c)}
                onNoteChange={(t) => handleCheckpointNote(3, t)}
                onNextHour={() => navigateToHour(4)}
              />
            )}

            {activeTab === 'Booking' && (
              <BookingView
                existingBooking={progress.booking}
                defaultGuestName={progress.name || ''}
                onConfirmBooking={handleConfirmBooking}
                onGoToWriting={() => navigateToTab('Writing')}
              />
            )}

            {activeTab === 'Writing' && (
              <WritingView
                message={progress.msg || ''}
                booking={progress.booking}
                rubric={progress.rubric}
                onMessageChange={handleMessageChange}
                onRubricChange={(idx, score) =>
                  updateProgress((prev) => ({ ...prev, rubric: { ...prev.rubric, [idx]: score } }))
                }
              />
            )}

            {activeTab === 'With your books' && (
              <BooksView
                bookNotes={progress.bookNotes}
                onNoteChange={(idx, note) =>
                  updateProgress((prev) => ({ ...prev, bookNotes: { ...prev.bookNotes, [idx]: note } }))
                }
              />
            )}

            {activeTab === 'Book pages' && <BookPagesView />}

            {activeTab === 'Summary' && (
              <SummaryView
                progress={progress}
                completedCount={completedCount}
                totalSteps={totalSteps}
                onCheckpointSelect={(c) => handleCheckpointSelect(4, c)}
                onCheckpointNoteChange={(t) => handleCheckpointNote(4, t)}
              />
            )}
          </>
        )}
      </main>

      {/* Global Institutional Footer with Theme, A+ Text & Audio Speed Controls */}
      <footer className="no-print border-t border-stone-200/80 bg-[#F6F5F0] pb-20 lg:pb-6 dark:border-emerald-950/60 dark:bg-[#0B1211]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:text-slate-400">
          <p>
            <strong className="text-slate-800 dark:text-slate-200">Tourism English Academy</strong> · Colegio Técnico Profesional Tronadora, Costa Rica · by Teacher Mr. Picado
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex overflow-hidden rounded-lg border border-stone-200 bg-white dark:border-slate-700 dark:bg-[#111C1A]">
              {([0.75, 1, 1.25] as PlaybackRate[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleAudioRateChange(r)}
                  className={`min-h-[34px] px-2.5 font-mono text-[11px] font-semibold tabular-nums transition ${
                    audioState.rate === r
                      ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                      : 'text-slate-600 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {r}×
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setLargeText((l) => !l)}
              aria-pressed={largeText}
              className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 text-[11px] font-semibold transition ${
                largeText
                  ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                  : 'border-stone-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#111C1A] dark:text-slate-200'
              }`}
            >
              <Type className="h-3.5 w-3.5" />
              <span>A+</span>
            </button>
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 text-[11px] font-semibold text-slate-700 transition hover:border-teal-600 dark:border-slate-700 dark:bg-[#111C1A] dark:text-slate-200"
            >
              {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{darkMode ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Compact Active Audio Mini-Bar (only visible while loading, playing, or reporting an audio error) */}
      {(audioState.isPlaying || audioState.isLoading || audioState.error) && (
        <div
          className={`no-print fixed right-4 bottom-20 z-40 flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-2xl border px-4 py-2.5 text-white shadow-lg backdrop-blur-md lg:bottom-5 ${
            audioState.error
              ? 'border-rose-400/40 bg-rose-950/95'
              : 'border-teal-700/30 bg-slate-900/95 dark:border-teal-400/30 dark:bg-emerald-950/95'
          }`}
        >
          {audioState.error ? (
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
          ) : audioState.isLoading ? (
            <Loader2 className="h-4 w-4 shrink-0 animate-spin text-teal-400" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold">
              {audioState.error ? 'Audio con voz natural no disponible' : audioState.label}
            </p>
            <p className="text-[11px] text-stone-300">
              {audioState.error
                ? audioState.error
                : audioState.isLoading
                ? 'Preparando voz natural humana…'
                : `${audioState.mode === 'studio' ? 'Audio de estudio' : 'Voz natural humana'} · ${audioState.rate}×`}
            </p>
          </div>
          {audioState.error ? (
            <button
              type="button"
              onClick={() => audioEngine.clearError()}
              aria-label="Cerrar aviso de audio"
              className="inline-flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white/25"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => audioEngine.stop()}
              aria-label="Stop audio"
              className="inline-flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white/25"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
            </button>
          )}
        </div>
      )}

      {/* Mobile Fixed Bottom Navigation (no grade selector; hidden on unauthenticated Home portal) */}
      {!(view === 'home' && !teacherAuthed && !activeStudent) && (
        <nav
          className="no-print pb-safe fixed right-0 bottom-0 left-0 z-30 border-t border-stone-200/90 bg-[#F6F5F0]/95 backdrop-blur-md lg:hidden dark:border-emerald-950/80 dark:bg-[#0B1211]/95"
          aria-label="Mobile navigation"
        >
          <div className="grid h-16 grid-cols-3 items-center">
            <button
              type="button"
              onClick={() => goToView('home')}
              className={`relative flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition ${
                view === 'home' || view === 'topics' || view === 'html-topic'
                  ? 'text-teal-700 dark:text-teal-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Home className="h-5 w-5" aria-hidden="true" />
              <span>Inicio</span>
            </button>

            {activeStudent && !teacherAuthed && (
              <button
                type="button"
                onClick={() => openGrade(activeStudent.grade)}
                className={`relative flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition ${
                  view === 'grade' ||
                  view === 'unit1' ||
                  view === 'unit2' ||
                  view === 'unit-module' ||
                  view === 'g10-capstone' ||
                  view === 'study-sheets'
                    ? 'text-teal-700 dark:text-teal-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
                <span>Mi Nivel</span>
                {(view === 'grade' ||
                  view === 'unit1' ||
                  view === 'unit2' ||
                  view === 'unit-module' ||
                  view === 'g10-capstone' ||
                  view === 'study-sheets') && (
                  <span className="absolute top-0 h-0.5 w-7 rounded-full bg-teal-700 dark:bg-teal-400" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => goToView('centers')}
              className={`relative flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition ${
                view === 'centers' ? 'text-teal-700 dark:text-teal-400' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <BookOpen className="h-5 w-5" aria-hidden="true" />
              <span>Recursos</span>
              {view === 'centers' && (
                <span className="absolute top-0 h-0.5 w-7 rounded-full bg-teal-700 dark:bg-teal-400" />
              )}
            </button>

            {(teacherAuthed || !activeStudent) && (
              <button
                type="button"
                onClick={() => goToView('teacher')}
                className={`relative flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition ${
                  view === 'teacher' ? 'text-teal-700 dark:text-teal-400' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <span>Docente</span>
                {view === 'teacher' && (
                  <span className="absolute top-0 h-0.5 w-7 rounded-full bg-teal-700 dark:bg-teal-400" />
                )}
              </button>
            )}
          </div>
        </nav>
      )}
    </div>
  );
}
