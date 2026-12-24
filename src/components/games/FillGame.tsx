import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ArrowRight, Lightbulb } from "lucide-react";
import type { FillQuestion } from "@/lib/questions";
import { SpeakButton } from "../Speak";
import type { GameApi } from "./GameClient";

const clean = (s: string) => s.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();

export function FillGame({ questions, api }: { questions: FillQuestion[]; api: GameApi }) {
  const [i, setI] = useState(0);
  const [value, setValue] = useState("");
  const [hint, setHint] = useState(false);
  const [checked, setChecked] = useState<null | boolean>(null);
  const [score, setScore] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const q = questions[i];

  useEffect(() => { api.progress(0, questions.length, 0); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { input.current?.focus(); }, [i]);

  function check(e?: React.FormEvent) {
    e?.preventDefault();
    if (checked !== null) return next();
    if (!value.trim()) return;
    const ok = clean(value) === clean(q.blank.answer);
    setChecked(ok);
    const s = ok ? score + 1 : score;
    setScore(s);
    api.answer(q.word, ok);
    api.progress(i + 1, questions.length, s);
  }

  function next() {
    if (i + 1 >= questions.length) return api.finish(score, questions.length);
    setI(i + 1); setValue(""); setHint(false); setChecked(null);
  }

  const a = q.blank.answer;
  return (
    <form key={i} onSubmit={check} className="animate-fade-up">
      <div className="card p-6 sm:p-8">
        <div className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-lav-500">Fill in the blank</div>
        <p className="h-display text-xl leading-relaxed text-ink-800 sm:text-2xl">
          {q.blank.before}
          <span className={clsx("mx-1 inline-block min-w-[6rem] border-b-2 px-1 text-center font-semibold", checked === null ? "border-ink-700/40 text-mute-300" : checked ? "border-lav-400 text-lav-500" : "border-red-300 text-red-600")}>
            {checked === null ? "?" : a}
          </span>
          {q.blank.after}
        </p>
        <div className="mt-4 rounded-xl bg-paper-100 px-4 py-3 text-sm text-ink-700">
          <b>Gợi ý nghĩa:</b> {q.word.meaning_vi}
          {q.word.past_simple && <span className="text-mute-500"> · thay cho “{q.word.word}”</span>}
          {hint && <span className="ml-2 text-mute-500">· starts with “{a[0]}”, {a.replace(/\s/g, "").length} letters</span>}
        </div>

        <div className="mt-5 flex gap-2">
          <input
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={checked !== null}
            className={clsx("input text-base", checked === false && "border-red-300 bg-red-50", checked === true && "border-lav-400 bg-lav-50")}
            placeholder="Type the missing word…"
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
          />
          {checked === null && !hint && (
            <button type="button" onClick={() => setHint(true)} className="btn-outline shrink-0" title="Show hint"><Lightbulb size={16} /></button>
          )}
          <button className="btn-primary shrink-0">{checked === null ? "Check" : "Next"}</button>
        </div>
      </div>

      {checked !== null && (
        <div className={clsx("mt-4 animate-fade-up rounded-2xl border p-5", checked ? "border-lav-200 bg-lav-50" : "border-amber-200 bg-amber-50")}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className={clsx("font-semibold", checked ? "text-ink-700" : "text-amber-800")}>
                {checked ? "Correct! 🎉" : <>The answer is <b>{a}</b>{value && <> – you wrote “{value}”</>}</>}
              </div>
              <p className="mt-1 text-sm text-ink-700">{q.word.word} {q.word.ipa} – {q.word.definition_en}.</p>
              <p className="mt-1 text-sm text-mute-500">{q.word.example_vi}</p>
            </div>
            <SpeakButton text={a} />
          </div>
          <div className="mt-4 flex justify-end">
            <button type="button" onClick={next} className="btn-primary">{i + 1 >= questions.length ? "See results" : "Next"} <ArrowRight size={16} /></button>
          </div>
        </div>
      )}
    </form>
  );
}
