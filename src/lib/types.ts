export type Role = "student" | "teacher";
export type Category = "speaking" | "writing1" | "writing2" | "verbs" | "listening" | "reading";
export type WordStatus = "new" | "learning" | "review" | "mastered";

export interface Profile {
  id: string;
  username: string;
  full_name: string;
  role: Role;
  is_active: boolean;
  daily_goal: number;
  xp: number;
  streak: number;
  best_streak: number;
  last_study_date: string | null;
  created_at: string;
}

export interface VocabSet {
  id: string;
  slug: string;
  category: Category;
  group_name: string;
  title: string;
  description: string;
  sort_order: number;
}

export interface Word {
  id: string;
  set_id: string;
  word: string;
  ipa: string;
  pos: string;
  meaning_vi: string;
  definition_en: string;
  synonyms: string[];
  collocations: string[];
  example: string;
  example_vi: string;
  tag: string;
  past_simple: string;
  past_participle: string;
  usage_note: string;
  challenge_sentence: string;
  challenge_answer: string;
  challenge_options: string[];
  challenge_explanation: string;
  sort_order: number;
}

export interface UserWord {
  user_id: string;
  word_id: string;
  status: WordStatus;
  saved: boolean;
  step: number;
  due_date: string | null;
  correct_count: number;
  wrong_count: number;
  last_reviewed: string | null;
  learned_at: string | null;
}

export interface Assignment {
  id: string;
  teacher_id: string | null;
  student_id: string;
  set_id: string;
  title: string;
  word_count: number;
  require_flashcards: boolean;
  require_quiz: boolean;
  min_score: number;
  deadline: string | null;
  note: string;
  completed_at: string | null;
  created_at: string;
}

export interface AssignmentProgress {
  words_learned: number;
  flashcards_done: boolean;
  best_quiz: number;
  started: boolean;
  complete: boolean;
}

export interface GameResult {
  id: string;
  user_id: string;
  set_id: string | null;
  game: string;
  score: number;
  total: number;
  created_at: string;
}

export const CATEGORY_LABEL: Record<Category, string> = {
  speaking: "IELTS Speaking",
  writing1: "Writing Task 1",
  writing2: "Writing Task 2",
  verbs: "100 Essential Verbs",
  listening: "IELTS Listening",
  reading: "IELTS Reading",
};
