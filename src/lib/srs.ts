import { addDays, todayVN } from "./dates";
import type { UserWord, WordStatus } from "./types";

/** Review intervals in days: 1 → 3 → 7 → 14 → 30. Passing the 30-day review = Mastered. */
export const INTERVALS = [1, 3, 7, 14, 30];
export const MASTERED_STEP = 5;

export type Rating = "again" | "hard" | "good" | "easy";

export interface SrsState {
  step: number;
  status: WordStatus;
  due_date: string | null;
}

/** The status a student sees, taking today's date into account. */
export function effectiveStatus(row: Pick<UserWord, "status" | "due_date"> | undefined | null, today = todayVN()): WordStatus {
  if (!row || row.status === "new") return "new";
  if (row.due_date && row.due_date <= today) return "review";
  return row.status;
}

export function isDue(row: Pick<UserWord, "status" | "due_date"> | undefined | null, today = todayVN()) {
  return !!row && row.status !== "new" && !!row.due_date && row.due_date <= today;
}

/** Next schedule after a flashcard rating. */
export function schedule(prev: Pick<UserWord, "step"> | null | undefined, rating: Rating, today = todayVN()): SrsState {
  const step = prev?.step ?? 0;
  if (rating === "again") return { step: 0, status: "review", due_date: today };
  let next: number;
  if (rating === "hard") next = Math.max(1, step);
  else if (rating === "good") next = Math.min(step + 1, MASTERED_STEP);
  else next = Math.min(step + 2, MASTERED_STEP);
  const interval = INTERVALS[Math.min(next, INTERVALS.length) - 1];
  return {
    step: next,
    status: next >= MASTERED_STEP ? "mastered" : "learning",
    due_date: addDays(today, interval),
  };
}

export const STATUS_LABEL: Record<WordStatus, string> = {
  new: "New",
  learning: "Learning",
  review: "Need Review",
  mastered: "Mastered",
};
