// Builds game questions from a vocabulary set. Pure functions – no I/O.
import { findInSentence } from "./highlight";
import type { Word } from "./types";

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const uniq = (xs: string[]) => [...new Map(xs.map((x) => [x.toLowerCase(), x])).values()];
const norm = (s: string) => s.toLowerCase().trim();

/** Pick n distractors from candidates, excluding anything equal to the answer or in `exclude`. */
function distractors(answer: string, candidates: string[], n = 3, exclude: string[] = []): string[] {
  const bad = new Set([answer, ...exclude].map(norm));
  return shuffle(uniq(candidates.filter((c) => c && !bad.has(norm(c))))).slice(0, n);
}

export interface Blank {
  before: string;
  answer: string;
  after: string;
}

/** The word's example sentence with the word (or, for verbs, its paraphrase) cut out. */
export function blankFor(w: Word): Blank | null {
  const candidates = w.past_simple ? [w.word, ...w.synonyms] : [w.word];
  const hit = findInSentence(w.example, candidates);
  if (!hit) return null;
  return { before: hit[0], answer: hit[1], after: hit[2] };
}

export interface ChoiceQuestion {
  word: Word;
  kind: "meaning" | "synonym" | "context" | "challenge";
  prompt: string;
  sentence?: { before: string; target: string; after: string; blank: boolean };
  options: string[];
  answer: string;
  explanation: string;
}

function explain(w: Word) {
  return `${w.word} ${w.ipa} – ${w.meaning_vi}. ${w.definition_en}.`;
}

export function meaningQuestion(w: Word, pool: Word[]): ChoiceQuestion | null {
  const opts = distractors(w.meaning_vi, pool.filter((p) => p.id !== w.id).map((p) => p.meaning_vi));
  if (opts.length < 3) return null;
  return {
    word: w, kind: "meaning", prompt: `What does “${w.word}” mean?`,
    options: shuffle([w.meaning_vi, ...opts]), answer: w.meaning_vi, explanation: explain(w),
  };
}

export function synonymQuestion(w: Word, pool: Word[]): ChoiceQuestion | null {
  if (!w.synonyms.length) return null;
  const answer = shuffle(w.synonyms)[0];
  const others = pool.filter((p) => p.id !== w.id).flatMap((p) => p.synonyms.slice(0, 2));
  const opts = distractors(answer, others, 3, [...w.synonyms, w.word]);
  if (opts.length < 3) return null;
  return {
    word: w, kind: "synonym", prompt: `Choose the closest synonym / paraphrase of “${w.word}”.`,
    options: shuffle([answer, ...opts]), answer,
    explanation: `${w.word} ≈ ${w.synonyms.join(", ")}. ${w.definition_en}. Lưu ý: synonyms có sắc thái riêng, không phải lúc nào cũng thay thế hoàn toàn được cho nhau.`,
  };
}

export function contextQuestion(w: Word, pool: Word[]): ChoiceQuestion | null {
  const b = blankFor(w);
  if (!b) return null;
  const others = pool.filter((p) => p.id !== w.id);
  const samePos = others.filter((p) => p.pos === w.pos);
  const forms = (list: Word[]) => list.map((p) => blankFor(p)?.answer ?? (p.past_simple ? "" : p.word)).filter(Boolean);
  let opts = distractors(b.answer, forms(samePos));
  if (opts.length < 3) opts = [...opts, ...distractors(b.answer, forms(others), 3 - opts.length, opts)];
  if (opts.length < 3) return null;
  return {
    word: w, kind: "context", prompt: "Choose the word that best completes the sentence.",
    sentence: { before: b.before, target: b.answer, after: b.after, blank: true },
    options: shuffle([b.answer, ...opts]), answer: b.answer,
    explanation: `${b.answer} – ${w.meaning_vi}. ${w.example_vi}`,
  };
}

/** Synonym Challenge: a basic word in context – pick the paraphrase that fits. */
export function challengeQuestion(w: Word, pool: Word[]): ChoiceQuestion | null {
  if (w.challenge_sentence && w.challenge_answer) {
    const m = w.challenge_sentence.match(/^(.*)\[(.+?)\](.*)$/);
    if (!m) return null;
    const opts = shuffle([w.challenge_answer, ...w.challenge_options.slice(0, 3)]);
    return {
      word: w, kind: "challenge",
      prompt: `Which option best replaces “${m[2]}” in this sentence?`,
      sentence: { before: m[1], target: m[2], after: m[3], blank: false },
      options: opts, answer: w.challenge_answer, explanation: w.challenge_explanation,
    };
  }
  if (!w.synonyms.length) return null;
  const hit = findInSentence(w.example, [w.word]);
  if (!hit) return null;
  const answer = w.synonyms[0];
  const others = pool.filter((p) => p.id !== w.id && p.pos === w.pos).flatMap((p) => p.synonyms.slice(0, 1));
  let opts = distractors(answer, others, 3, [...w.synonyms, w.word]);
  if (opts.length < 3) opts = [...opts, ...distractors(answer, pool.filter((p) => p.id !== w.id).flatMap((p) => p.synonyms), 3 - opts.length, [...w.synonyms, w.word, ...opts])];
  if (opts.length < 3) return null;
  return {
    word: w, kind: "challenge",
    prompt: `Which word or phrase is closest in meaning to “${hit[1]}” in this sentence?`,
    sentence: { before: hit[0], target: hit[1], after: hit[2], blank: false },
    options: shuffle([answer, ...opts]), answer,
    explanation: `${w.word} ≈ ${w.synonyms.join(", ")} (${w.meaning_vi}). ${w.definition_en}.`,
  };
}

/** Multiple choice quiz: mixes meaning, synonym and context questions. */
export function buildQuiz(words: Word[], pool: Word[]): ChoiceQuestion[] {
  const makers = [meaningQuestion, synonymQuestion, contextQuestion];
  return words
    .map((w, i) => {
      const order = [...makers.slice(i % 3), ...makers.slice(0, i % 3)];
      for (const make of order) {
        const q = make(w, pool);
        if (q) return q;
      }
      return null;
    })
    .filter((q): q is ChoiceQuestion => !!q);
}

export function buildSentenceCompletion(words: Word[], pool: Word[]) {
  return words.map((w) => contextQuestion(w, pool)).filter((q): q is ChoiceQuestion => !!q);
}

export function buildSynonymChallenge(words: Word[], pool: Word[]) {
  return words.map((w) => challengeQuestion(w, pool)).filter((q): q is ChoiceQuestion => !!q);
}

export interface FillQuestion { word: Word; blank: Blank }
export function buildFill(words: Word[]): FillQuestion[] {
  return words.map((w) => ({ word: w, blank: blankFor(w) })).filter((q): q is FillQuestion => !!q.blank);
}

export interface ScrambleQuestion { word: Word; target: string; letters: { ch: string; id: number }[] }
export function buildScramble(words: Word[]): ScrambleQuestion[] {
  return words
    .map((w) => {
      const target = w.past_simple && w.synonyms.length ? w.synonyms[0] : w.word;
      const letters = target.replace(/[\s-]/g, "").split("");
      if (letters.length < 3 || letters.length > 16 || target.split(" ").length > 2 || /[^a-zA-Z\s-]/.test(target)) return null;
      let mixed = shuffle(letters.map((ch, id) => ({ ch: ch.toLowerCase(), id })));
      for (let i = 0; i < 5 && mixed.map((m) => m.ch).join("") === letters.join("").toLowerCase(); i++) mixed = shuffle(mixed);
      return { word: w, target, letters: mixed };
    })
    .filter((q): q is ScrambleQuestion => !!q);
}

export type MatchMode = "meaning" | "synonym" | "collocation";
export interface MatchRound { mode: MatchMode; pairs: { word: Word; left: string; right: string }[] }

function collocationClue(w: Word): string | null {
  for (const c of w.collocations) {
    const hit = findInSentence(c, [w.word]);
    if (hit && (hit[0] + hit[2]).trim()) return `${hit[0]}___${hit[2]}`.trim();
  }
  return null;
}

export function buildMatching(words: Word[]): MatchRound[] {
  const modes: MatchMode[] = ["meaning", "synonym", "collocation"];
  const rounds: MatchRound[] = [];
  const list = shuffle(words);
  for (let i = 0, r = 0; i < list.length; i += 5, r++) {
    const chunk = list.slice(i, i + 5);
    if (chunk.length < 3 && rounds.length) {
      rounds[rounds.length - 1].pairs.push(...chunk.map((w) => ({ word: w, left: w.word, right: w.meaning_vi })));
      break;
    }
    const mode = modes[r % 3];
    const pairs = chunk.map((w) => {
      if (mode === "synonym" && w.synonyms.length) return { word: w, left: w.word, right: w.synonyms[0] };
      if (mode === "collocation") {
        const clue = collocationClue(w);
        if (clue) return { word: w, left: w.word, right: clue };
      }
      return { word: w, left: w.word, right: w.meaning_vi };
    });
    rounds.push({ mode, pairs });
  }
  return rounds;
}
