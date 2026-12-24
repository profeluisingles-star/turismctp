export interface UnitVocabItem {
  id: string;
  category: string;
  en: string;
  es: string;
  example: string;
  exampleEs: string;
}

export interface UnitDialogue {
  id: string;
  title: string;
  setting: string;
  lines: Array<{ speaker: string; role: 'staff' | 'guest'; text: string; es: string }>;
}

export interface UnitChecklistTask {
  title: string;
  instructions: string;
  items: string[];
}

export interface UnitQuizItem {
  id: string;
  category: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface UnitSimItem {
  id: string;
  context: string;
  guestLine: string;
  options: Array<{ label: string; feedback: string; isCorrect: boolean }>;
}

export interface UnitWritingPrompt {
  title: string;
  instructions: string;
  minWords: number;
  maxWords: number;
  starters: string[];
  placeholder: string;
}

export interface InteractiveUnitContent {
  unitId: string;
  grade: 10 | 11 | 12;
  unitNumber: number;
  title: string;
  titleEs: string;
  hours: number;
  topicsLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  grammarTipTitle: string;
  grammarTipBody: string;
  grammarExamples: string[];
  vocabCategories: string[];
  vocab: UnitVocabItem[];
  dialogues: UnitDialogue[];
  checklistTask: UnitChecklistTask;
  quiz: UnitQuizItem[];
  simulations: UnitSimItem[];
  writing: UnitWritingPrompt;
}
