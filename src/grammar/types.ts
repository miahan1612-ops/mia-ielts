// Format of the "Ngữ pháp" (grammar) section. Content lives in src/grammar/topics-*.ts.
// Text fields accept **bold** markup.

export type Skill = "Listening" | "Reading" | "Writing" | "Speaking";

export type Block =
  /** A paragraph of explanation. */
  | { t: "p"; text: string }
  /** Formulas / patterns, shown in highlighted boxes. */
  | { t: "formula"; items: string[] }
  /** A small table (first row = header). */
  | { t: "table"; head: string[]; rows: string[][] }
  /** IELTS-style examples. `tag` names where it is used, e.g. "Task 1", "Speaking". */
  | { t: "examples"; items: { en: string; vi?: string; tag?: string }[] }
  /** Common mistakes: wrong → right, with the reason. */
  | { t: "mistakes"; items: { wrong: string; right: string; why: string }[] }
  /** Exam tips per skill. */
  | { t: "tips"; items: { skill: Skill; text: string }[] }
  /** A short highlighted note ("Nhớ nhanh"). */
  | { t: "note"; text: string };

export interface Section { title: string; blocks: Block[] }

export interface QuizItem { prompt: string; options: string[]; answer: number; explain: string }

export interface Topic {
  id: string;            // ASCII, used in the page address
  title: string;
  english: string;
  summary: string;
  focus?: boolean;       // shown with a "Trọng tâm" badge
  sections: Section[];
  quiz: QuizItem[];      // answer = index as written (shuffled on screen)
}
