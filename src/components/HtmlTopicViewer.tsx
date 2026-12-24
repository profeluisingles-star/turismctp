import { useState } from 'react';
import { ArrowLeft, Download, Maximize2, Minimize2 } from 'lucide-react';
import type { ImportedHtmlTopic } from '../utils/topicStore';
import { formatBytes } from '../utils/topicStore';

interface HtmlTopicViewerProps {
  topic: ImportedHtmlTopic;
  onBack: () => void;
}

export function HtmlTopicViewer({ topic, onBack }: HtmlTopicViewerProps) {
  const [expanded, setExpanded] = useState(false);

  const handleDownload = () => {
    const blob = new Blob([topic.htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = topic.fileName || `${topic.topicLabel}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      className={
        expanded
          ? 'fixed inset-0 z-50 flex flex-col bg-[#F6F5F0] dark:bg-[#0B1211]'
          : 'flex flex-col overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]'
      }
    >
      {/* Compact control bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200/80 bg-white px-4 py-3 dark:border-slate-800 dark:bg-[#111C1A]">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 text-sm font-semibold text-slate-800 transition hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Topics</span>
          </button>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              {topic.grade} · {topic.topicLabel} · {formatBytes(topic.sizeBytes)}
            </p>
            <h1 className="truncate font-display text-base font-bold text-slate-900 sm:text-lg dark:text-white">
              {topic.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownload}
            aria-label="Download HTML file"
            className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl border border-stone-200 text-slate-700 transition hover:bg-stone-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Download className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? 'Exit fullscreen' : 'Expand fullscreen'}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 text-xs font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
          >
            {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            <span className="hidden sm:inline">{expanded ? 'Exit full' : 'Fullscreen'}</span>
          </button>
        </div>
      </div>

      {/* Sandboxed lesson iframe (allow-scripts + allow-forms + allow-downloads, NO allow-same-origin) */}
      <iframe
        title={topic.title}
        srcDoc={topic.htmlContent}
        sandbox="allow-scripts allow-forms allow-downloads"
        className={`w-full border-0 bg-white ${expanded ? 'flex-1' : 'h-[78vh] min-h-[540px]'}`}
      />
    </section>
  );
}
