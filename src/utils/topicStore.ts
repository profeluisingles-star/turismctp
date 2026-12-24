export type TopicGrade = '10th' | '11th' | '12th' | 'Other';

export interface ImportedHtmlTopic {
  id: string;
  title: string;
  grade: TopicGrade;
  topicLabel: string;
  description: string;
  fileName: string;
  sizeBytes: number;
  addedAt: number;
  htmlContent: string;
}

export type ImportedTopicMeta = Omit<ImportedHtmlTopic, 'htmlContent'>;

const DB_NAME = 'tea_topics_db';
const DB_VERSION = 1;
const STORE_NAME = 'html_topics';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function listImportedTopics(): Promise<ImportedHtmlTopic[]> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const rows = (req.result as ImportedHtmlTopic[]) || [];
        rows.sort((a, b) => a.grade.localeCompare(b.grade) || a.topicLabel.localeCompare(b.topicLabel) || b.addedAt - a.addedAt);
        resolve(rows);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function saveImportedTopic(topic: ImportedHtmlTopic): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(topic);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function deleteImportedTopic(id: string): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export function detectGradeFromText(text: string): TopicGrade {
  const lower = text.toLowerCase();
  if (/\b10(th|°|mo)?\b|d[eé]cimo/.test(lower)) return '10th';
  if (/\b11(th|°|mo)?\b|und[eé]cimo/.test(lower)) return '11th';
  if (/\b12(th|°|mo)?\b|duod[eé]cimo/.test(lower)) return '12th';
  return 'Other';
}

export function detectTopicLabel(text: string): string {
  const m = text.match(/\b(topic|tema|unit|unidad)\s*(\d+)\b/i);
  if (m) return `Topic ${m[2]}`;
  return 'Attached lesson';
}

export function parseHtmlMetadata(fileName: string, htmlContent: string): {
  title: string;
  grade: TopicGrade;
  topicLabel: string;
  description: string;
} {
  let docTitle = '';
  let heading = '';
  let subtitle = '';

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlContent, 'text/html');
    docTitle = doc.querySelector('title')?.textContent?.trim() || '';
    heading = doc.querySelector('h1')?.textContent?.trim() || '';
    subtitle =
      doc.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() ||
      doc.querySelector('p')?.textContent?.trim().slice(0, 140) ||
      '';
  } catch {
    // Fallback to filename
  }

  const combined = `${fileName} ${docTitle} ${heading}`;
  const cleanName = fileName
    .replace(/\.(html?|HTML?)$/, '')
    .replace(/[_-]+/g, ' ')
    .trim();

  return {
    title: heading || docTitle || cleanName,
    grade: detectGradeFromText(combined),
    topicLabel: detectTopicLabel(combined),
    description: subtitle || 'Interactive standalone HTML lesson stored locally on your device.',
  };
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
