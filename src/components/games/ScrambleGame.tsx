import { useEffect, useState } from "react";
import clsx from "clsx";
import { ArrowRight, Delete, RotateCcw } from "lucide-react";
import type { ScrambleQuestion } from "@/lib/questions";
import { SpeakButton } from "../Speak";
import type { GameApi } from "./GameClient";

export function ScrambleGame({ questions, api }: { questions: ScrambleQuestion[]; api: GameApi }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number[]>([]); // ids of letter tiles, in order
  const [checked, setChecked] = useState<null | boolean>(null);
  const [score, setScore] = useState(0);
  const q = questions[i];
  const slots = q.target.replace(/[\s-]/g, "").length;

  useEffect(() => { api.progress(0, questions.length, 0); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (checked !== null) { if (e.key === "Enter") next(); return; }
      if (e.key === "Backspace") return setPicked((p) => p.slice(0, -1));
      const tile = q.letters.find((l) => l.ch === e.key.toLowerCase() && !picked.includes(l.id));
      if (tile) pick(tile.id);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  function pick(id: number) {
    if (checked !== null || picked.includes(id)) return;
    const next = [...picked, id];
    setPicked(next);
    if (next.length === slots) {
      const guess = next.map((n) => q.letters.find((l) => l.id === n)!.ch).join("");
      const ok = guess === q.target.replace(/[\s-]/g, "").toLowerCase();
      setChecked(ok);
      const s = ok ? score + 1 : score;
      setScore(s);
      api.answer(q.word, ok);
      api.progress(i + 1, questions.length, s);
    }
  }

  function next() {
    if (i + 1 >= questions.length) return api.finish(score, questions.length);
    setI(i + 1); setPicked([]); setChecked(null);
  }

  // Lay out the slots, keeping spaces/hyphens of phrases visible.
  let cursor = 0;
  const layout = q.target.split("").map((ch, k) => {
    if (ch === " " || ch === "-") return <span key={k} className="w-3 text-center text-mute-400">{ch === "-" ? "-" : ""}</span>;
    const id = picked[cursor];
    const letter = id !== undefined ? q.letters.find((l) => l.id === id)!.ch : "";
    cursor++;
    return (
      <span key={k} className={clsx("flex h-11 w-9 items-center justify-center rounded-lg border-2 text-lg font-bold uppercase sm:h-12 sm:w-10",
        checked === null ? (letter ? "border-ink-700 bg-white text-ink-800" : "border-dashed border-paper-300 bg-paper-100") : checked ? "border-lav-400 bg-lav-50 text-ink-700" : "border-red-300 bg-red-50 text-red-600")}>
        {letter}
      </span>
    );
  });

  return (
    <div key={i} className="animate-fade-up">
      <div className="card p-6 text-center sm:p-8">
        <div className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-lav-500">Unscramble the word</div>
        <p className="text-lg font-semibold text-ink-800">{q.word.meaning_vi}</p>
        <p className="mt-1 text-sm text-mute-500">
          {q.word.past_simple ? <>A paraphrase of <b>“{q.word.word}”</b> · {q.word.definition_en}</> : q.word.definition_en}
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-1.5">{layout}</div>

        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {q.letters.map((l) => (
            <button
              key={l.id}
              onClick={() => pick(l.id)}
              disabled={picked.includes(l.id) || checked !== null}
              className="h-11 w-11 rounded-xl bg-ink-700 text-lg font-bold uppercase text-paper-100 shadow-soft transition hover:-translate-y-0.5 hover:bg-ink-800 disabled:translate-y-0 disabled:bg-paper-200 disabled:text-paper-300 disabled:shadow-none"
            >
              {l.ch}
            </button>
          ))}
        </div>

        {checked === null && (
          <div className="mt-5 flex justify-center gap-2">
            <button onClick={() => setPicked((p) => p.slice(0, -1))} className="btn-ghost"><Delete size={16} /> Undo</button>
            <button onClick={() => setPicked([])} className="btn-ghost"><RotateCcw size={16} /> Clear</button>
          </div>
        )}
      </div>

      {checked !== null && (
        <div className={clsx("mt-4 animate-fade-up rounded-2xl border p-5", checked ? "border-lav-200 bg-lav-50" : "border-amber-200 bg-amber-50")}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className={clsx("font-semibold", checked ? "text-ink-700" : "text-amber-800")}>{checked ? "Correct! 🎉" : <>The word is <b>{q.target}</b></>}</div>
              <p className="mt-1 text-sm text-ink-700">{q.word.example}</p>
            </div>
            <SpeakButton text={q.target} />
          </div>
          <div className="mt-4 flex justify-end">
            <button onClick={next} className="btn-primary">{i + 1 >= questions.length ? "See results" : "Next"} <ArrowRight size={16} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
