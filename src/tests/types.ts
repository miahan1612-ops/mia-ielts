// Format of a test ("bài kiểm tra"). One file per test in src/tests/, registered in index.ts.
import type { Category } from "@/lib/types";

/** Links a question to a library word, so a wrong answer sends that word to Review. */
export interface Ref { cat: Category; word: string }

export type Question =
  /** Hear the word (speech synthesis) and type it. Spelling must be exact. */
  | { kind: "dictation"; say: string; meaning: string; answers: string[]; ref?: Ref; explain?: string }
  /** Type the missing word(s). `text` contains "___" where the gap is. */
  | { kind: "gap"; text: string; hint?: string; answers: string[]; ref?: Ref; explain?: string }
  /** Multiple choice. `answer` is the index of the right option as written here (options are shuffled on screen). */
  | { kind: "mcq"; prompt: string; text?: string; options: string[]; answer: number; ref?: Ref; explain?: string };

export interface Part {
  title: string;
  skill: string;
  instructions: string;
  questions: Question[];
}

export interface TestDef {
  id: string;           // ASCII letters, digits and hyphens (used in the page address)
  title: string;
  date: string;         // YYYY-MM-DD
  durationMin: number;
  description: string;
  parts: Part[];
}
