import { useEffect, useState } from "react";
import clsx from "clsx";
import { Check, X, ArrowRight } from "lucide-react";
import type { ChoiceQuestion } from "@/lib/questions";
import { SpeakButton } from "../Speak";
import type { GameApi } from "./GameClient";

const KIND_LABEL = { meaning: "Meaning", synonym: "Synonym", context: "In context", challenge: "Paraphrase in context" };

export function ChoiceGame({ questions, api }: { questions: ChoiceQuestion[]; api: GameApi }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const q = questions[i];

  useEffect(() => { api.progress(0, questions.length, 0); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (!picked && ["1", "2", "3", "4"].includes(e.key) && q.options[Number(e.key) - 1]) choose(q.options[Number(e.key) - 1]);
      if (picked && e.key === "Enter") next();
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  function choose(opt: string) {
    if (picked) return;
    setPicked(opt);
    const ok = opt === q.answer;
    const s = ok ? score + 1 : score;
    setScore(s);
    api.answer(q.word, ok);
    api.progress(i + 1, questions.length, s);
  }

  function next() {
    if (i + 1 >= questions.length) api.finish(score, questions.length);
    else { setI(i + 1); setPicked(null); }
  }

  const correct = picked === q.answer;

  return (
    <div key={i} className="animate-fade-up">
      <div className="card p-6 sm:p-8">
        <div className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-lav-500">{KIND_LABEL[q.kind]}</div>
        <h2 className="text-lg font-semibold text-ink-800 sm:text-xl">{q.prompt}</h2>
        {q.sentence && (
          <p className="h-display mt-5 rounded-2xl bg-paper-100 p-5 text-xl leading-relaxed text-ink-800">
            {q.sentence.before}
            {q.sentence.blank ? (
              <span className={clsx("mx-1 inline-block min-w-[5rem] border-b-2 px-1 text-center font-semibold", picked ? (correct ? "border-lav-400 text-lav-500" : "border-red-300 text-red-600") : "border-ink-700/40 text-transparent")}>
                {picked ? q.answer : "____"}
              </span>
            ) : (
              <mark className="rounded bg-lav-100 px-1 font-semibold text-ink-800">{q.sentence.target}</mark>
            )}
            {q.sentence.after}
          </p>
        )}

        <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {q.options.map((opt, idx) => {
            const isAnswer = opt === q.answer;
            const isPicked = opt === picked;
            return (
              <button
                key={opt}
                onClick={() => choose(opt)}
                disabled={!!picked}
                className={clsx(
                  "flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition",
                  !picked && "border-paper-300 bg-white hover:border-lav-300 hover:bg-lav-50",
                  picked && isAnswer && "animate-pop border-lav-400 bg-lav-50 text-ink-800",
                  picked && isPicked && !isAnswer && "animate-shake border-red-300 bg-red-50 text-red-700",
                  picked && !isAnswer && !isPicked && "border-paper-200 opacity-50",
                )}
              >
                <span className={clsx("flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold", picked && isAnswer ? "bg-lav-400 text-white" : picked && isPicked ? "bg-red-400 text-white" : "bg-paper-200 text-mute-500")}>
                  {picked && isAnswer ? <Check size={14} /> : picked && isPicked ? <X size={14} /> : idx + 1}
                </span>
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {picked && (
        <div className={clsx("mt-4 animate-fade-up rounded-2xl border p-5", correct ? "border-lav-200 bg-lav-50" : "border-amber-200 bg-amber-50")}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className={clsx("font-semibold", correct ? "text-ink-700" : "text-amber-800")}>
                {correct ? "Correct! 🎉" : <>Not quite – the answer is <b>{q.answer}</b></>}
              </div>
              <p className="mt-1 text-sm text-ink-700">{q.explanation}</p>
              {!correct && <p className="mt-1 text-xs text-amber-700">“{q.word.word}” đã được thêm vào danh sách ôn tập.</p>}
            </div>
            <SpeakButton text={q.word.word} />
          </div>
          <div className="mt-4 flex justify-end">
            <button onClick={next} className="btn-primary">
              {i + 1 >= questions.length ? "See results" : "Next"} <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
