import { useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Edit3,
  ExternalLink,
  FileCode2,
  FolderPlus,
  Headphones,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { IMAGES } from '../data/content';
import type { ImportedHtmlTopic, TopicGrade } from '../utils/topicStore';
import { formatBytes, parseHtmlMetadata } from '../utils/topicStore';
import { ImageWithFallback } from './ImageWithFallback';

interface TopicsHubProps {
  topics: ImportedHtmlTopic[];
  topic1Completed: number;
  topic1Total: number;
  onOpenTopic1: () => void;
  onOpenHtmlTopic: (topic: ImportedHtmlTopic) => void;
  onAddTopics: (newTopics: ImportedHtmlTopic[]) => Promise<void>;
  onUpdateTopic: (topic: ImportedHtmlTopic) => Promise<void>;
  onDeleteTopic: (id: string) => Promise<void>;
}

const GRADE_FILTERS: Array<'All' | TopicGrade> = ['All', '10th', '11th', '12th', 'Other'];

export function TopicsHub({
  topics,
  topic1Completed,
  topic1Total,
  onOpenTopic1,
  onOpenHtmlTopic,
  onAddTopics,
  onUpdateTopic,
  onDeleteTopic,
}: TopicsHubProps) {
  const [gradeFilter, setGradeFilter] = useState<'All' | TopicGrade>('All');
  const [isDragging, setIsDragging] = useState(false);
  const [importing, setImporting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<{
    title: string;
    grade: TopicGrade;
    topicLabel: string;
    description: string;
  }>({ title: '', grade: '10th', topicLabel: '', description: '' });
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filteredTopics = useMemo(() => {
    if (gradeFilter === 'All') return topics;
    return topics.filter((t) => t.grade === gradeFilter);
  }, [topics, gradeFilter]);

  const showTopic1 = gradeFilter === 'All' || gradeFilter === '10th';
  const topic1Pct = Math.round((topic1Completed / topic1Total) * 100);

  const processFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setImporting(true);
    setStatusMsg('');
    const created: ImportedHtmlTopic[] = [];

    for (const file of Array.from(fileList)) {
      if (!/\.html?$/i.test(file.name)) continue;
      const htmlContent = await file.text();
      const meta = parseHtmlMetadata(file.name, htmlContent);
      created.push({
        id: `topic-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        title: meta.title,
        grade: meta.grade,
        topicLabel: meta.topicLabel,
        description: meta.description,
        fileName: file.name,
        sizeBytes: file.size,
        addedAt: Date.now(),
        htmlContent,
      });
    }

    if (created.length > 0) {
      await onAddTopics(created);
      setStatusMsg(
        created.length === 1
          ? `Added "${created[0].title}".`
          : `Added ${created.length} HTML lessons.`
      );
    } else {
      setStatusMsg('Please choose .html or .htm files.');
    }

    setImporting(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const startEdit = (topic: ImportedHtmlTopic) => {
    setEditingId(topic.id);
    setEditDraft({
      title: topic.title,
      grade: topic.grade,
      topicLabel: topic.topicLabel,
      description: topic.description,
    });
  };

  const saveEdit = async (topic: ImportedHtmlTopic) => {
    const trimmedTitle = editDraft.title.trim() || topic.title;
    await onUpdateTopic({
      ...topic,
      title: trimmedTitle,
      grade: editDraft.grade,
      topicLabel: editDraft.topicLabel.trim() || 'Attached lesson',
      description: editDraft.description.trim(),
    });
    setEditingId(null);
  };

  return (
    <section className="space-y-6">
      {/* Top heading + importer CTA */}
      <div className="flex flex-col gap-4 rounded-3xl border border-stone-200/80 bg-white p-5 shadow-xs sm:flex-row sm:items-end sm:justify-between sm:p-7 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div>
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            CTP Tronadora · Course Library
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Topics & HTML Lessons
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Keep all your grade topics organized in one place. Attach one or more standalone <code className="rounded bg-stone-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">.html</code> lesson files below — they stay stored locally on this device and open right inside the app.
          </p>
        </div>

        <label className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white transition hover:bg-teal-800 active:scale-[0.98] dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400">
          <Upload className="h-4 w-4" aria-hidden="true" />
          <span>{importing ? 'Importing…' : 'Attach HTML topic(s)'}</span>
          <input
            ref={fileInputRef}
            type="file"
            accept=".html,.htm,text/html"
            multiple
            className="sr-only"
            onChange={(e) => void processFiles(e.target.files)}
          />
        </label>
      </div>

      {/* Drag & drop import strip */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          void processFiles(e.dataTransfer.files);
        }}
        className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-6 text-center transition ${
          isDragging
            ? 'border-teal-600 bg-teal-50/70 dark:border-teal-400 dark:bg-teal-950/35'
            : 'border-stone-300/90 bg-white/60 dark:border-slate-700 dark:bg-[#111C1A]/50'
        }`}
      >
        <FolderPlus className="h-6 w-6 text-teal-700 dark:text-teal-400" aria-hidden="true" />
        <p className="mt-2 text-sm font-medium text-slate-800 dark:text-slate-200">
          Drop multiple <span className="font-mono text-xs">.html</span> topic files here, or tap “Attach HTML topic(s)”
        </p>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          Stored safely in browser IndexedDB (supports large files with embedded audio).
        </p>
        {statusMsg && (
          <p className="mt-2 text-xs font-semibold text-teal-700 dark:text-teal-300">
            {statusMsg}
          </p>
        )}
      </div>

      {/* Grade Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter topics by grade">
          {GRADE_FILTERS.map((grade) => {
            const active = gradeFilter === grade;
            return (
              <button
                key={grade}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setGradeFilter(grade)}
                className={`min-h-[40px] rounded-xl border px-3.5 text-sm font-medium transition ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                    : 'border-stone-200 bg-white text-slate-700 hover:border-teal-500/60 dark:border-emerald-950/70 dark:bg-[#111C1A] dark:text-slate-200'
                }`}
              >
                {grade === 'All' ? 'All grades' : grade}
              </button>
            );
          })}
        </div>
        <p className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
          {1 + topics.length} topic(s) available
        </p>
      </div>

      {/* Topics Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {/* Built-in Topic 1 (Full Interactive Course) */}
        {showTopic1 && (
          <article className="flex flex-col overflow-hidden rounded-3xl border border-teal-600/35 bg-white shadow-xs dark:border-teal-500/35 dark:bg-[#111C1A]">
            <div className="relative h-40 w-full overflow-hidden">
              <ImageWithFallback
                src={IMAGES.heroLodge}
                alt="Boutique eco-lodge overlooking Lake Arenal"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[11px] font-semibold tracking-wider text-teal-200 uppercase">
                  10th · Topic 1 · Enhanced App
                </p>
                <h2 className="font-display text-xl font-bold text-white">Making Reservations</h2>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Hotel rooms, restaurant tables, and Arenal Volcano tours with 4 interactive hours, 51 flashcards, and live booking practice.
                </p>
                <div className="mt-4 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Headphones className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
                    85 studio audios
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
                    4 hours
                  </span>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-xs font-medium text-slate-600 tabular-nums dark:text-slate-300">
                    <span>Progress</span>
                    <span className="text-teal-700 dark:text-teal-400">
                      {topic1Completed}/{topic1Total} ({topic1Pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-teal-600 transition-all dark:bg-teal-400"
                      style={{ width: `${topic1Pct}%` }}
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenTopic1}
                className="mt-5 min-h-[46px] w-full rounded-xl bg-teal-700 text-sm font-semibold text-white transition hover:bg-teal-800 active:scale-[0.98] dark:bg-teal-500 dark:text-slate-950"
              >
                Open Topic 1
              </button>
            </div>
          </article>
        )}

        {/* Attached HTML Topics */}
        {filteredTopics.map((topic) => {
          const isEditing = editingId === topic.id;
          const isConfirmingDelete = confirmDeleteId === topic.id;

          return (
            <article
              key={topic.id}
              className="flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]"
            >
              {isEditing ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                      Edit topic details
                    </span>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      aria-label="Cancel editing"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-stone-100 dark:hover:bg-slate-800"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={editDraft.title}
                    onChange={(e) => setEditDraft((d) => ({ ...d, title: e.target.value }))}
                    placeholder="Topic title"
                    className="min-h-[42px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={editDraft.grade}
                      onChange={(e) =>
                        setEditDraft((d) => ({ ...d, grade: e.target.value as TopicGrade }))
                      }
                      className="min-h-[42px] rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    >
                      <option value="10th">10th</option>
                      <option value="11th">11th</option>
                      <option value="12th">12th</option>
                      <option value="Other">Other</option>
                    </select>
                    <input
                      type="text"
                      value={editDraft.topicLabel}
                      onChange={(e) => setEditDraft((d) => ({ ...d, topicLabel: e.target.value }))}
                      placeholder="Topic 2"
                      className="min-h-[42px] rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={editDraft.description}
                    onChange={(e) => setEditDraft((d) => ({ ...d, description: e.target.value }))}
                    placeholder="Short description"
                    className="w-full rounded-xl border border-stone-300 bg-stone-50 p-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => void saveEdit(topic)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-teal-700 text-sm font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
                  >
                    <Check className="h-4 w-4" />
                    <span>Save details</span>
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                        <FileCode2 className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => startEdit(topic)}
                          aria-label={`Edit ${topic.title}`}
                          className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-slate-500 transition hover:bg-stone-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        {isConfirmingDelete ? (
                          <button
                            type="button"
                            onClick={() => {
                              setConfirmDeleteId(null);
                              void onDeleteTopic(topic.id);
                            }}
                            className="min-h-[38px] rounded-lg bg-rose-600 px-2.5 text-xs font-semibold text-white"
                          >
                            Confirm
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(topic.id)}
                            aria-label={`Remove ${topic.title}`}
                            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-slate-500 transition hover:bg-rose-50 hover:text-rose-700 dark:text-slate-400 dark:hover:bg-rose-950/50 dark:hover:text-rose-300"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="mt-4 text-xs font-semibold tracking-wider text-amber-700 uppercase dark:text-amber-400">
                      {topic.grade} · {topic.topicLabel} · HTML
                    </p>
                    <h2 className="mt-1 font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                      {topic.title}
                    </h2>
                    <p className="mt-1.5 line-clamp-3 text-sm text-slate-600 dark:text-slate-300">
                      {topic.description}
                    </p>
                    <p className="mt-3 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                      {topic.fileName} · {formatBytes(topic.sizeBytes)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenHtmlTopic(topic)}
                    className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 text-sm font-semibold text-white transition hover:bg-slate-800 active:scale-[0.98] dark:bg-white dark:text-slate-950 dark:hover:bg-stone-200"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Open lesson</span>
                  </button>
                </>
              )}
            </article>
          );
        })}
      </div>

      {/* Helpful note about upgrading any HTML in chat */}
      <div className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-300">
        <strong className="font-semibold text-slate-900 dark:text-white">Tip:</strong> When you want any attached HTML turned into a full native topic (with generated photos, fast extracted audio, flashcards, and mobile-optimized views like Topic 1), attach the file in our chat and tell me which topic number it is.
      </div>
    </section>
  );
}
