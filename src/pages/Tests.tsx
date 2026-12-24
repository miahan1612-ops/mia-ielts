import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowLeft, CheckCircle2, ClipboardCheck, Clock, Copy, Headphones, RotateCcw, Send, Volume2, XCircle } from "lucide-react";
import { PageHeader, EmptyState } from "@/components/ui";
import { speak } from "@/components/Speak";
import { TESTS, questionCount } from "@/tests";
import type { Question, TestDef } from "@/tests/types";
import { addTestAttempt, getState, update, useStore, type TestAttempt } from "@/lib/store";
import { answerWord } from "@/lib/learning";
import { library } from "@/lib/data";
import { formatDate } from "@/lib/dates";
import { shuffle } from "@/lib/questions";

/* ───────────── grading ───────────── */

const clean = (s: string) =>
  s.toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, " ").replace(/^[\s"'.,!?]+|[\s"'.,!?]+$/g, "").trim();

/** Letters printed right before the gap (e.g. "t___" gives "t"), so the learner may type the whole word or the rest of it. */
function gapPrefix(text: string) {
  const before = text.split("___")[0];
  return before.match(/([A-Za-z]+)$/)?.[1] ?? "";
}

function isCorrect(q: Question, value: string | undefined): boolean {
  if (value === undefined || value === "") return false;
  if (q.kind === "mcq") return Number(value) === q.answer;
  const typed = clean(value);
  const ok = q.answers.map(clean);
  if (ok.includes(typed)) return true;
  if (q.kind === "gap") {
    const p = gapPrefix(q.text).toLowerCase();
    if (p && ok.includes(clean(p + typed))) return true;
  }
  return false;
}

const correctText = (q: Question) => (q.kind === "mcq" ? q.options[q.answer] : q.answers.join(" / "));
const givenText = (q: Question, v: string | undefined) => (v === undefined || v === "" ? "(bỏ trống)" : q.kind === "mcq" ? q.options[Number(v)] : v);

interface Numbered { id: string; n: number; part: number; q: Question }

function numbered(t: TestDef): Numbered[] {
  let n = 0;
  return t.parts.flatMap((p, pi) => p.questions.map((q, qi) => ({ id: `${pi}-${qi}`, n: ++n, part: pi, q })));
}

function grade(t: TestDef, answers: Record<string, string>) {
  const items = numbered(t).map((x) => ({ ...x, ok: isCorrect(x.q, answers[x.id]) }));
  const parts = t.parts.map((p, pi) => {
    const mine = items.filter((x) => x.part === pi);
    return { title: p.title, skill: p.skill, score: mine.filter((x) => x.ok).length, total: mine.length };
  });
  return { items, parts, score: items.filter((x) => x.ok).length, total: items.length };
}

/* ───────────── list ───────────── */

export function TestsPage() {
  const tests = useStore((s) => s.tests);
  return (
    <div>
      <PageHeader eyebrow="Kiểm tra" title="Bài kiểm tra" subtitle="Bài kiểm tra theo từng buổi học. Làm một lần, có giới hạn thời gian, chấm điểm tự động và gửi kết quả cho giáo viên." />
      {TESTS.length === 0 ? (
        <EmptyState title="Chưa có bài kiểm tra" text="Giáo viên sẽ thêm bài kiểm tra trước mỗi buổi học." />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {TESTS.map((t, i) => {
            const attempts = tests[t.id] ?? [];
            const last = attempts[attempts.length - 1];
            return (
              <Link key={t.id} href={`/tests/${t.id}`} className={clsx("group relative overflow-hidden rounded-[2rem] p-6 transition hover:-translate-y-0.5 hover:shadow-lift", i === 0 ? "bg-lav-400 text-white" : "card")}>
                <div className={clsx("text-sm font-semibold", i === 0 ? "text-white/80" : "text-lav-500")}>{formatDate(t.date)}{i === 0 && " · Mới nhất"}</div>
                <h2 className="h-display mt-1 text-2xl font-semibold">{t.title}</h2>
                <p className={clsx("mt-2 text-sm", i === 0 ? "text-white/85" : "text-mute-500")}>{t.description}</p>
                <div className="mt-5 flex flex-wrap items-center gap-2 text-sm font-semibold">
                  <span className={clsx("chip px-3 py-1", i === 0 ? "bg-white/20" : "bg-paper-200 text-ink-700")}><ClipboardCheck size={14} /> {questionCount(t)} câu</span>
                  <span className={clsx("chip px-3 py-1", i === 0 ? "bg-white/20" : "bg-paper-200 text-ink-700")}><Clock size={14} /> {t.durationMin} phút</span>
                  {last && (
                    <span className={clsx("chip px-3 py-1", i === 0 ? "bg-ink-900 text-white" : "bg-lav-100 text-ink-800")}>
                      Đã làm · {Math.round((last.score / last.total) * 100)}%
                    </span>
                  )}
                </div>
                <span className={clsx("btn mt-5", i === 0 ? "bg-ink-900 text-white hover:bg-ink-800" : "btn-primary")}>{last ? "Xem kết quả" : "Làm bài"}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ───────────── one test ───────────── */

interface Draft { name: string; startedAt: string; answers: Record<string, string>; order: Record<string, number[]> }

const draftKey = (id: string) => `mia-ielts:test-draft:${id}`;
function readDraft(id: string): Draft | null {
  try { const raw = localStorage.getItem(draftKey(id)); return raw ? (JSON.parse(raw) as Draft) : null; } catch { return null; }
}
function writeDraft(id: string, d: Draft | null) {
  try { if (d) localStorage.setItem(draftKey(id), JSON.stringify(d)); else localStorage.removeItem(draftKey(id)); } catch { /* storage blocked */ }
}

export function TestPage({ test }: { test: TestDef }) {
  const attempts = useStore((s) => s.tests[test.id] ?? []);
  const [draft, setDraft] = useState<Draft | null>(() => readDraft(test.id));
  const [view, setView] = useState<number | null>(() => (readDraft(test.id) ? null : attempts.length ? attempts.length - 1 : null));

  if (draft) {
    return (
      <Runner
        test={test}
        draft={draft}
        onChange={(d) => { setDraft(d); writeDraft(test.id, d); }}
        onSubmit={(a) => {
          writeDraft(test.id, null);
          setDraft(null);
          addTestAttempt(test.id, a);
          setView(getState().tests[test.id].length - 1);
        }}
      />
    );
  }
  if (view !== null && attempts[view]) {
    return <Result test={test} attempt={attempts[view]} index={view} count={attempts.length} onRetake={() => setView(null)} onPick={setView} />;
  }
  return (
    <Intro
      test={test}
      attempts={attempts}
      onShow={() => setView(attempts.length - 1)}
      onStart={(name) => {
        const order: Record<string, number[]> = {};
        numbered(test).forEach(({ id, q }) => { if (q.kind === "mcq") order[id] = shuffle(q.options.map((_, i) => i)); });
        const d: Draft = { name, startedAt: new Date().toISOString(), answers: {}, order };
        writeDraft(test.id, d);
        setDraft(d);
        window.scrollTo({ top: 0 });
      }}
    />
  );
}

function Intro({ test, attempts, onStart, onShow }: { test: TestDef; attempts: TestAttempt[]; onStart: (name: string) => void; onShow: () => void }) {
  const saved = useStore((s) => s.name);
  const [name, setName] = useState(saved);
  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/tests" className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-mute-500 hover:text-ink-700"><ArrowLeft size={15} /> Bài kiểm tra</Link>
      <section className="overflow-hidden rounded-[2rem] bg-lav-400 p-7 text-white sm:p-9">
        <div className="text-sm font-semibold text-white/80">Kiểm tra · {formatDate(test.date)}</div>
        <h1 className="h-display mt-1 text-3xl font-semibold sm:text-4xl">{test.title}</h1>
        <div className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
          <span className="chip bg-white/20 px-3 py-1"><ClipboardCheck size={14} /> {questionCount(test)} câu</span>
          <span className="chip bg-white/20 px-3 py-1"><Clock size={14} /> {test.durationMin} phút</span>
          {test.parts.some((p) => p.questions.some((q) => q.kind === "dictation")) && <span className="chip bg-white/20 px-3 py-1"><Headphones size={14} /> Cần bật loa</span>}
        </div>
      </section>

      <section className="card mt-6 p-6 sm:p-7">
        <h2 className="font-semibold text-ink-800">Cấu trúc bài</h2>
        <ol className="mt-3 space-y-2">
          {test.parts.map((p, i) => (
            <li key={i} className="flex items-center gap-3 rounded-2xl bg-paper p-3">
              <span className={clsx("flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-ink-800", p.skill === "Listening" ? "bg-peach-200" : "bg-lav-200")}>{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-ink-800">{p.title}</span>
                <span className="text-xs text-mute-500">{p.skill}</span>
              </span>
              <span className="text-sm font-semibold text-mute-500">{p.questions.length} câu</span>
            </li>
          ))}
        </ol>
        <ul className="mt-5 list-disc space-y-1 pl-5 text-sm text-mute-500">
          <li>Đồng hồ chạy ngay khi bắt đầu. Hết giờ, bài tự nộp.</li>
          <li>Câu gõ chữ phải đúng chính tả; không phân biệt chữ hoa, chữ thường.</li>
          <li>Bài làm được lưu tự động; lỡ tải lại trang vẫn làm tiếp được (đồng hồ vẫn chạy).</li>
          {test.parts.some((p) => p.questions.some((q) => q.ref)) && <li>Từ làm sai sẽ được thêm vào mục Review để ôn lại.</li>}
        </ul>

        <form
          className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end"
          onSubmit={(e) => {
            e.preventDefault();
            const n = name.trim().slice(0, 40);
            if (!n) return;
            update((s) => ({ ...s, name: n }));
            onStart(n);
          }}
        >
          <label className="flex-1">
            <span className="label">Họ và tên học sinh</span>
            <input value={name} onChange={(e) => setName(e.target.value)} required className="input text-base" placeholder="VD: Nguyễn Thu Linh" autoComplete="name" />
          </label>
          <button className="btn-primary px-6 py-3" disabled={!name.trim()}>Bắt đầu làm bài</button>
        </form>
        {attempts.length > 0 && (
          <button onClick={onShow} className="mt-4 text-sm font-semibold text-lav-500 hover:underline">
            Bạn đã làm bài này {attempts.length} lần · xem kết quả gần nhất
          </button>
        )}
      </section>
    </div>
  );
}

function useNow(ms = 1000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), ms); return () => clearInterval(t); }, [ms]);
  return now;
}

const mmss = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;

function Runner({ test, draft, onChange, onSubmit }: { test: TestDef; draft: Draft; onChange: (d: Draft) => void; onSubmit: (a: TestAttempt) => void }) {
  const items = useMemo(() => numbered(test), [test]);
  const now = useNow();
  const left = Math.max(0, Math.round((new Date(draft.startedAt).getTime() + test.durationMin * 60_000 - now) / 1000));
  const answered = items.filter((x) => (draft.answers[x.id] ?? "") !== "").length;
  const [confirm, setConfirm] = useState(false);
  const submitted = useRef(false);

  function submit() {
    if (submitted.current) return;
    submitted.current = true;
    const g = grade(test, draft.answers);
    // Wrong answers send the linked word to today's review.
    const lib = library();
    const state = getState();
    for (const it of g.items) {
      if (it.ok || !it.q.ref) continue;
      const ref = it.q.ref;
      const w = lib.words.find((x) => x.word.toLowerCase() === ref.word.toLowerCase() && lib.setById.get(x.set_id)?.category === ref.cat);
      if (w) void answerWord(w.id, state.words[w.id], false);
    }
    onSubmit({ name: draft.name, score: g.score, total: g.total, startedAt: draft.startedAt, submittedAt: new Date().toISOString(), answers: draft.answers, order: draft.order });
    window.scrollTo({ top: 0 });
  }

  useEffect(() => { if (left === 0) submit(); }, [left]);

  const set = (id: string, v: string) => onChange({ ...draft, answers: { ...draft.answers, [id]: v } });

  return (
    <div className="mx-auto max-w-3xl">
      <div className="sticky top-14 z-20 -mx-4 mb-6 bg-paper/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:top-0 lg:mx-0 lg:rounded-b-3xl lg:px-0">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold text-ink-800">{test.title}</div>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-paper-300"><div className="h-full rounded-full bg-lav-400 transition-all" style={{ width: `${(answered / items.length) * 100}%` }} /></div>
              <span className="text-xs font-semibold text-mute-500">{answered}/{items.length}</span>
            </div>
          </div>
          <span className={clsx("inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-display text-sm font-bold tabular-nums", left < 300 ? "bg-peach-400 text-white" : "bg-ink-800 text-white")} role="timer" aria-label="Thời gian còn lại">
            <Clock size={14} /> {mmss(left)}
          </span>
          <button onClick={() => setConfirm(true)} className="btn-primary py-2"><Send size={15} /> Nộp bài</button>
        </div>
      </div>

      <div className="space-y-8">
        {test.parts.map((p, pi) => (
          <section key={pi}>
            <div className={clsx("rounded-3xl p-5", p.skill === "Listening" ? "bg-peach-100" : "bg-lav-100")}>
              <div className="text-xs font-semibold text-ink-600">Part {pi + 1} · {p.skill}</div>
              <h2 className="h-display mt-0.5 text-xl font-semibold text-ink-900">{p.title}</h2>
              <p className="mt-1.5 text-sm text-ink-700">{p.instructions}</p>
            </div>
            <div className="mt-3 space-y-3">
              {items.filter((x) => x.part === pi).map((x) => (
                <QuestionCard key={x.id} item={x} value={draft.answers[x.id] ?? ""} order={draft.order[x.id]} onChange={(v) => set(x.id, v)} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <button onClick={() => setConfirm(true)} className="btn-primary px-8 py-3"><Send size={16} /> Nộp bài</button>
      </div>

      {confirm && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink-900/40 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-lift">
            <h3 id="confirm-title" className="h-display text-xl font-semibold text-ink-800">Nộp bài?</h3>
            <p className="mt-2 text-sm text-mute-500">
              Bạn đã làm {answered}/{items.length} câu.
              {answered < items.length && <> Còn <b className="text-peach-500">{items.length - answered} câu bỏ trống</b> sẽ bị tính sai.</>}
              {" "}Sau khi nộp không sửa được nữa.
            </p>
            <div className="mt-5 flex gap-2">
              <button onClick={submit} className="btn-primary flex-1">Nộp bài</button>
              <button onClick={() => setConfirm(false)} className="btn-outline flex-1" autoFocus>Làm tiếp</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Bold({ text }: { text: string }) {
  return <>{text.split(/\*\*(.+?)\*\*/g).map((s, i) => (i % 2 ? <b key={i} className="rounded bg-lemon-200 px-1 text-ink-900">{s}</b> : <Fragment key={i}>{s}</Fragment>))}</>;
}

function QuestionCard({ item, value, order, onChange }: { item: Numbered; value: string; order?: number[]; onChange: (v: string) => void }) {
  const { q, n, id } = item;
  const done = value !== "";
  return (
    <div className={clsx("card p-5 transition", done && "ring-1 ring-lav-200")}>
      <div className="flex gap-3">
        <span className={clsx("flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold", done ? "bg-lav-400 text-white" : "bg-paper-200 text-ink-700")}>{n}</span>
        <div className="min-w-0 flex-1">
          {q.kind === "dictation" && (
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => speak(q.say)} className="btn bg-peach-300 py-2 text-ink-900 hover:bg-peach-200" aria-label={`Nghe câu ${n}`}>
                <Volume2 size={16} /> Nghe
              </button>
              <span className="text-sm text-mute-500">Nghĩa: <b className="text-ink-700">{q.meaning}</b></span>
              <input id={`q-${id}`} value={value} onChange={(e) => onChange(e.target.value)} className="input w-full text-base sm:w-56" placeholder="Gõ từ bạn nghe được" autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label={`Câu ${n}`} />
            </div>
          )}

          {q.kind === "gap" && <GapInput q={q} id={id} n={n} value={value} onChange={onChange} />}

          {q.kind === "mcq" && (
            <fieldset>
              <legend className="text-[15px] font-medium text-ink-800">{q.prompt}</legend>
              {q.text && <p className="mt-2 rounded-2xl bg-paper p-3 text-[15px] text-ink-800"><Bold text={q.text} /></p>}
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {(order ?? q.options.map((_, i) => i)).map((oi, k) => {
                  const picked = value === String(oi);
                  return (
                    <label key={oi} className={clsx("flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition", picked ? "border-lav-400 bg-lav-50 text-ink-900" : "border-paper-300 bg-white text-ink-800 hover:border-lav-300")}>
                      <input type="radio" name={`q-${id}`} className="sr-only" checked={picked} onChange={() => onChange(String(oi))} />
                      <span className={clsx("flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold", picked ? "bg-lav-400 text-white" : "bg-paper-200 text-mute-500")}>{"ABCD"[k]}</span>
                      {q.options[oi]}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          )}
        </div>
      </div>
    </div>
  );
}

function GapInput({ q, id, n, value, onChange }: { q: Extract<Question, { kind: "gap" }>; id: string; n: number; value: string; onChange: (v: string) => void }) {
  const prefix = gapPrefix(q.text);
  const [rawBefore, after = ""] = q.text.split("___");
  const before = prefix ? rawBefore.slice(0, -prefix.length) : rawBefore;
  return (
    <div>
      <p className="text-[15px] leading-9 text-ink-800">
        {before}
        <input
          id={`q-${id}`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mx-1 inline-block w-40 rounded-xl border border-paper-300 bg-paper-100 px-3 py-1 align-middle text-base text-ink-900 outline-none transition focus:border-lav-400 focus:bg-white focus:ring-4 focus:ring-lav-100"
          placeholder={prefix ? `${prefix}…` : ""}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label={`Câu ${n}`}
        />
        {after}
      </p>
      {(q.hint || prefix) && (
        <p className="mt-1 text-xs text-mute-500">
          {q.hint && <>Gợi ý: {q.hint}</>}
          {prefix && <>{q.hint ? " · " : ""}gõ cả từ, bắt đầu bằng “{prefix}”</>}
        </p>
      )}
    </div>
  );
}

/* ───────────── result ───────────── */

function Result({ test, attempt, index, count, onRetake, onPick }: { test: TestDef; attempt: TestAttempt; index: number; count: number; onRetake: () => void; onPick: (i: number) => void }) {
  const g = useMemo(() => grade(test, attempt.answers), [test, attempt]);
  const pct = Math.round((g.score / g.total) * 100);
  const minutes = Math.max(1, Math.round((new Date(attempt.submittedAt).getTime() - new Date(attempt.startedAt).getTime()) / 60000));
  const [onlyWrong, setOnlyWrong] = useState(true);
  const [msg, setMsg] = useState<string | null>(null);
  const [showText, setShowText] = useState(false);
  const verdict = pct >= 90 ? "Xuất sắc!" : pct >= 75 ? "Tốt lắm!" : pct >= 50 ? "Khá – cần ôn thêm phần sai." : "Cần ôn lại kỹ các từ bên dưới.";

  const wrong = g.items.filter((x) => !x.ok);
  const report = [
    "MIA IELTS – Kết quả kiểm tra",
    `Bài: ${test.title} (${formatDate(test.date)})`,
    `Học sinh: ${attempt.name}`,
    `Điểm: ${g.score}/${g.total} (${pct}%)`,
    `Thời gian làm: ${minutes} phút · Lần làm: ${index + 1}`,
    ...g.parts.map((p, i) => `Part ${i + 1} – ${p.title}: ${p.score}/${p.total}`),
    wrong.length ? `Câu sai: ${wrong.map((x) => `${x.n} (${givenText(x.q, attempt.answers[x.id])} → ${correctText(x.q)})`).join("; ")}` : "Không sai câu nào.",
  ].join("\n");

  async function copy() {
    setShowText(true);
    try { await navigator.clipboard.writeText(report); setMsg("Đã copy. Dán vào Zalo/Messenger để gửi giáo viên."); }
    catch { setMsg("Không copy tự động được. Hãy chọn đoạn văn bản bên dưới và copy."); }
  }

  const ring = 2 * Math.PI * 42;
  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/tests" className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-mute-500 hover:text-ink-700"><ArrowLeft size={15} /> Bài kiểm tra</Link>

      <section className="overflow-hidden rounded-[2rem] bg-ink-800 text-white">
        <div className="flex flex-col items-center gap-6 p-7 sm:flex-row sm:p-9">
          <div className="relative h-36 w-36 shrink-0">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="10" />
              <circle cx="50" cy="50" r="42" fill="none" stroke={pct >= 75 ? "#B6B0FB" : pct >= 50 ? "#FFB27E" : "#F99A5B"} strokeWidth="10" strokeLinecap="round" strokeDasharray={ring} strokeDashoffset={ring * (1 - pct / 100)} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="h-display text-4xl font-semibold">{pct}%</span>
              <span className="text-xs text-white/70">{g.score}/{g.total} câu</span>
            </div>
          </div>
          <div className="text-center sm:text-left">
            <div className="text-sm text-white/70">{attempt.name} · lần {index + 1} · {minutes} phút</div>
            <h1 className="h-display mt-1 text-3xl font-semibold">{verdict}</h1>
            <p className="mt-1 text-sm text-white/70">{test.title}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
              <button onClick={copy} className="btn bg-lav-300 text-ink-900 hover:bg-lav-200"><Copy size={15} /> Copy kết quả gửi giáo viên</button>
              <button onClick={onRetake} className="btn border border-white/25 text-white hover:bg-white/10"><RotateCcw size={15} /> Làm lại</button>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2">
          {g.parts.map((p, i) => (
            <div key={i} className="bg-ink-800 px-6 py-3.5">
              <div className="flex items-center justify-between text-sm"><span className="truncate pr-3 text-white/80">Part {i + 1} · {p.title}</span><b>{p.score}/{p.total}</b></div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><div className={clsx("h-full rounded-full", p.skill === "Listening" ? "bg-peach-300" : "bg-lav-300")} style={{ width: `${(p.score / p.total) * 100}%` }} /></div>
            </div>
          ))}
        </div>
      </section>

      {msg && <p className="mt-4 text-sm font-medium text-ink-700" role="status">{msg}</p>}
      {showText && <textarea readOnly value={report} onFocus={(e) => e.target.select()} className="input mt-2 h-40 font-mono text-xs" aria-label="Kết quả dạng văn bản" />}

      {count > 1 && (
        <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-mute-500">Các lần làm:</span>
          {Array.from({ length: count }, (_, i) => (
            <button key={i} onClick={() => onPick(i)} className={clsx("rounded-full px-3 py-1 font-semibold", i === index ? "bg-ink-800 text-white" : "bg-paper-200 text-ink-700 hover:bg-paper-300")}>Lần {i + 1}</button>
          ))}
        </div>
      )}

      <section className="mt-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="h-display text-xl font-semibold text-ink-800">Xem lại bài làm</h2>
          <div className="flex gap-1 rounded-2xl bg-paper-200 p-1 text-sm font-semibold">
            <button onClick={() => setOnlyWrong(true)} className={clsx("rounded-xl px-3 py-1.5", onlyWrong ? "bg-white text-ink-800 shadow-soft" : "text-mute-500")}>Câu sai ({wrong.length})</button>
            <button onClick={() => setOnlyWrong(false)} className={clsx("rounded-xl px-3 py-1.5", !onlyWrong ? "bg-white text-ink-800 shadow-soft" : "text-mute-500")}>Tất cả ({g.total})</button>
          </div>
        </div>
        {wrong.some((x) => x.q.ref) && <p className="mb-3 text-sm text-mute-500">Các từ làm sai đã được thêm vào <Link href="/review" className="font-semibold text-lav-500 hover:underline">Review</Link> để ôn lại.</p>}
        <div className="space-y-2.5">
          {g.items.filter((x) => !onlyWrong || !x.ok).map((x) => (
            <div key={x.id} className="card p-4">
              <div className="flex gap-3">
                {x.ok ? <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-lav-500" /> : <XCircle size={22} className="mt-0.5 shrink-0 text-peach-500" />}
                <div className="min-w-0 flex-1 text-sm">
                  <div className="font-medium text-ink-800">
                    <span className="mr-1.5 font-bold">{x.n}.</span>
                    {x.q.kind === "dictation" ? <>Nghe và viết · <span className="text-mute-500">{x.q.meaning}</span></> : x.q.kind === "gap" ? x.q.text.replace("___", "_____") : <>{x.q.prompt}{x.q.text && <> — <Bold text={x.q.text} /></>}</>}
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                    <span className={x.ok ? "text-ink-700" : "text-peach-500 line-through decoration-peach-300"}>Bạn: {givenText(x.q, attempt.answers[x.id])}</span>
                    {!x.ok && <span className="font-semibold text-ink-800">Đáp án: {correctText(x.q)}</span>}
                  </div>
                  {x.q.explain && <p className="mt-1.5 text-mute-500">{x.q.explain}</p>}
                </div>
              </div>
            </div>
          ))}
          {onlyWrong && wrong.length === 0 && <div className="card p-6 text-center text-sm text-mute-500">Không sai câu nào. Tuyệt vời! 🎉</div>}
        </div>
      </section>
    </div>
  );
}
