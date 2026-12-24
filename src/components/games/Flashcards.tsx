import { useEffect, useState } from "react";
import clsx from "clsx";
import { RotateCw } from "lucide-react";
import type { Word } from "@/lib/types";
import type { Rating } from "@/lib/srs";
import { SpeakButton, speak } from "../Speak";
import { Highlight } from "../Highlight";
import type { GameApi } from "./GameClient";

const RATINGS: { id: Rating; label: string; hint: string; cls: string }[] = [
  { id: "again", label: "Again", hint: "Chưa nhớ", cls: "border-red-200 bg-red-50 text-red-700 hover:bg-red-100" },
  { id: "hard", label: "Hard", hint: "Nhớ mang máng", cls: "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100" },
  { id: "good", label: "Good", hint: "Nhớ", cls: "border-lav-300 bg-lav-50 text-ink-700 hover:bg-lav-100" },
  { id: "easy", label: "Easy", hint: "Rất dễ", cls: "border-ink-600 bg-ink-700 text-paper-100 hover:bg-ink-800" },
];

export function Flashcards({ words, api }: { words: Word[]; api: GameApi }) {
  // "Again" puts the card back at the end of the queue (once) so it is seen again this session.
  const [queue, setQueue] = useState<{ w: Word; retry: boolean }[]>(() => words.map((w) => ({ w, retry: false })));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [score, setScore] = useState(0);
  const card = queue[pos];

  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.code === "Space") { e.preventDefault(); setFlipped((f) => !f); }
      if (flipped && ["1", "2", "3", "4"].includes(e.key)) rate(RATINGS[Number(e.key) - 1].id);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  function rate(r: Rating) {
    if (!card) return;
    const good = r === "good" || r === "easy";
    const newScore = !card.retry && good ? score + 1 : score;
    if (!card.retry) api.rate(card.w, r);
    const nextQueue = r === "again" && !card.retry ? [...queue, { w: card.w, retry: true }] : queue;
    setQueue(nextQueue);
    setScore(newScore);
    setFlipped(false);
    const next = pos + 1;
    const firstPass = Math.min(next, words.length);
    api.progress(firstPass, words.length, newScore);
    if (next >= nextQueue.length) api.finish(newScore, words.length);
    else setPos(next);
  }

  if (!card) return null;
  const w = card.w;

  return (
    <div>
      <div className="flip-scene">
        <div
          role="button"
          tabIndex={0}
          onClick={() => setFlipped((f) => !f)}
          className={clsx("flip-card relative h-[26rem] w-full cursor-pointer sm:h-[24rem]", flipped && "flipped")}
        >
          {/* Front */}
          <div className="flip-face card absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
            {card.retry && <span className="chip absolute left-5 top-5 bg-red-50 text-red-700">Again</span>}
            <span className="chip absolute right-5 top-5 bg-paper-200 text-mute-500">{w.pos}</span>
            <div className="h-display text-4xl font-semibold text-ink-800 sm:text-5xl">{w.word}</div>
            <div className="mt-3 flex items-center gap-1 text-lg text-mute-500">
              {w.ipa}
              <SpeakButton text={w.word} />
            </div>
            <div className="absolute bottom-6 flex items-center gap-1.5 text-xs text-mute-400"><RotateCw size={13} /> Tap or press Space to flip</div>
          </div>
          {/* Back */}
          <div className="flip-face flip-back card absolute inset-0 overflow-y-auto p-6 sm:p-8">
            <div className="flex items-baseline justify-between gap-3">
              <div className="h-display text-2xl font-semibold text-ink-800">{w.word}</div>
              <span className="text-sm text-mute-400">{w.ipa}</span>
            </div>
            <div className="mt-1 text-lg font-semibold text-lav-500">{w.meaning_vi}</div>
            <div className="text-sm text-mute-500">{w.definition_en}</div>
            {w.synonyms.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wide text-mute-400">≈</span>
                {w.synonyms.map((s) => <span key={s} className="rounded-full bg-lav-100 px-2.5 py-0.5 text-xs font-semibold text-ink-700">{s}</span>)}
              </div>
            )}
            {w.collocations.length > 0 && (
              <div className="mt-3 text-sm text-ink-700"><span className="text-xs font-semibold uppercase tracking-wide text-mute-400">Collocations · </span>{w.collocations.join(" · ")}</div>
            )}
            <div className="mt-4 rounded-xl bg-paper-100 p-3.5 text-sm">
              <p className="text-ink-800"><Highlight sentence={w.example} words={[w.word, ...w.synonyms]} /></p>
              <p className="mt-1 text-mute-500">{w.example_vi}</p>
            </div>
          </div>
        </div>
      </div>

      {flipped && (<div className="mt-5 grid animate-fade-up grid-cols-4 gap-2">
        {RATINGS.map((r, i) => (
          <button key={r.id} onClick={() => rate(r.id)} className={clsx("rounded-xl border px-2 py-3 text-center transition active:scale-[.97]", r.cls)}>
            <div className="text-sm font-bold">{r.label}</div>
            <div className="text-[11px] opacity-75">{r.hint}<span className="hidden sm:inline"> · {i + 1}</span></div>
          </button>
        ))}
      </div>)}
      {!flipped && (
        <div className="mt-5 text-center">
          <button onClick={() => { setFlipped(true); speak(w.word); }} className="btn-primary px-8">Show answer</button>
        </div>
      )}
    </div>
  );
}
