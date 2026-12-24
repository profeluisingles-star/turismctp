export type HourNumber = 1 | 2 | 3 | 4;

export type TabId =
  | 'Vocabulary'
  | 'Memory'
  | 'Checkpoint 1'
  | 'Language'
  | 'Dialogues'
  | 'Spelling'
  | 'Sentences'
  | 'Checkpoint 2'
  | 'Quiz'
  | 'Simulation'
  | 'Checkpoint 3'
  | 'Booking'
  | 'Writing'
  | 'With your books'
  | 'Book pages'
  | 'Summary';

export type VocabCategory = 'Hotel' | 'Restaurant' | 'Travel';

export type DialogueSceneId = 'Hotel' | 'Restaurant' | 'Travel agency' | 'Check-in change';

export interface VocabItem {
  id: string;
  category: VocabCategory;
  en: string;
  es: string;
  example: string;
  exampleEs: string;
  audioUrl?: string;
}

export interface DialogueLine {
  speaker: string;
  role: 'staff' | 'guest';
  text: string;
  es: string;
  audioUrl?: string;
}

export interface DialogueScene {
  id: DialogueSceneId;
  title: string;
  subtitle: string;
  setting: string;
  image: string;
  imageAlt: string;
  durationHint: string;
  keyDetails: string[];
  lines: DialogueLine[];
  isBonus?: boolean;
}

export interface LanguageExpression {
  id: string;
  category: 'Requests' | 'Questions' | 'Dates & Times' | 'Directions' | 'Clarifying';
  en: string;
  es: string;
  tip: string;
  audioUrl?: string;
}

export interface QuizQuestion {
  id: string;
  category: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  listenText?: string;
}

export interface SimulationOption {
  label: string;
  feedback: string;
  isCorrect: boolean;
}

export interface SimulationScenario {
  id: string;
  context: string;
  callerLine: string;
  roleLabel: string;
  audioUrl?: string;
  options: SimulationOption[];
}

export interface SentenceBuilderItem {
  id: string;
  target: string;
  es: string;
  hint: string;
}

export interface SpellingNameItem {
  name: string;
  originHint: string;
  context: string;
}

export interface RoomType {
  id: 'single' | 'double' | 'twin' | 'suite';
  name: string;
  rate: number;
  maxGuests: number;
  beds: string;
  view: string;
  features: string[];
  image?: string;
  imageAlt: string;
}

export interface BookTask {
  id: number;
  book: string;
  pages: string;
  prompt: string;
  checklist: string[];
}

export interface BookPdfReference {
  title: string;
  shortName: string;
  pages: number[];
}

export interface BookingRecord {
  guestName: string;
  email: string;
  checkIn: string;
  nights: number;
  guests: number;
  roomId: RoomType['id'];
  breakfast: boolean;
  shuttle: boolean;
  specialRequest: string;
  total: number;
  confirmationCode: string;
  summaryText: string;
}

export interface ProgressData {
  name?: string;
  done: Record<string, boolean>;
  masteredWords: Record<string, boolean>;
  quiz?: number;
  quizTotal?: number;
  bestMemoryMoves?: number;
  spellingStreak?: number;
  booking?: BookingRecord;
  bk?: string;
  msg?: string;
  rubric: Record<number, number>;
  checkpoints: Record<number, 'yes' | 'practice' | 'help'>;
  checkpointNotes: Record<number, string>;
  bookNotes: Record<number, string>;
}
