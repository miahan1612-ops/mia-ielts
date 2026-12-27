import { Fragment, useMemo, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpenText, CheckCircle2, Ear, Lightbulb, Mic, PenLine, RotateCcw, Sigma, SpellCheck, XCircle } from "lucide-react";
import { TOPICS } from "@/grammar";
import type { Block, QuizItem, Skill, Topic } from "@/grammar/types";
import { setGrammarDone, useStore } from "@/lib/store";
import { shuffle } from "@/lib/questions";

/** Renders **bold** markup. */
function Rich({ text }: { text: string }) {
  return <>{text.split(/\*\*(.+?)\*\*/g).map((s, i) => (i % 2 ? <b key={i} className="font-semibold text-ink-900">{s}</b> : <Fragment key={i}>{s}</Fragment>))}</>;
}

const SKILL: Record<Skill, { icon: typeof Ear; cls: string }> = {
  Listening: { icon: Ear, cls: "bg-lav-100 text-lav-500" },
  Reading: { icon: BookOpenText, cls: "bg-lemon-200 text-ink-800" },
  Writing: { icon: PenLine, cls: "bg-peach-100 text-peach-800" },
  Speaking: { icon: Mic, cls: "bg-paper-200 text-ink-700" },
};

/* ───────────── list ───────────── */

export function GrammarPage() {
  const done = useStore((s) => s.grammar);
  const count = TOPICS.filter((t) => done[t.id]).length;
  return (
    <div className="mx-auto max-w-5xl">
      <section className="relative overflow-hidden rounded-[2rem] bg-ink-800 p-6 text-white sm:p-8">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-lav-200">Ngữ pháp IELTS</span>
        <h1 className="h-display mt-2 text-3xl font-semibold sm:text-4xl">Ngữ pháp trọng tâm cần nhớ</h1>
        <p className="mt-3 max-w-2xl text-sm text-white/70">
          Chỉ giữ kiến thức dùng thật trong bài thi: công thức, ví dụ IELTS, lỗi hay gặp và mẹo cho cả Listening, Reading, Writing, Speaking. Mỗi chủ đề có câu hỏi tự kiểm tra ở cuối.
        </p>
        <div className="mt-5 flex items-center gap-3">
          <div className="h-2 w-40 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-peach-300" style={{ width: `${(count / TOPICS.length) * 100}%` }} /></div>
          <span className="text-sm text-white/80">Đã ôn {count}/{TOPICS.length} chủ đề</span>
        </div>
        <SpellCheck size={120} className="pointer-events-none absolute -right-4 -top-4 text-white/5" />
      </section>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {TOPICS.map((t, i) => (
          <Link key={t.id} href={`/grammar/${t.id}`} className="card group flex gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-lift">
            <span className={clsx("flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-sm font-bold", done[t.id] ? "bg-lav-400 text-white" : "bg-paper-200 text-ink-700")}>
              {done[t.id] ? <CheckCircle2 size={20} /> : i + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-ink-800">{t.title}</span>
                {t.focus && <span className="rounded-full bg-peach-100 px-2 py-0.5 text-[11px] font-semibold text-peach-800">Trọng tâm</span>}
              </span>
              <span className="mt-0.5 block text-xs text-mute-400">{t.english}</span>
              <span className="mt-2 block text-sm leading-relaxed text-mute-500">{t.summary}</span>
            </span>
            <ArrowRight size={16} className="mt-1 shrink-0 text-mute-300 transition group-hover:translate-x-0.5 group-hover:text-ink-700" />
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ───────────── topic ───────────── */

export function GrammarTopicPage({ topic }: { topic: Topic }) {
  const done = useStore((s) => s.grammar[topic.id]);
  const idx = TOPICS.findIndex((t) => t.id === topic.id);
  const prev = TOPICS[idx - 1];
  const next = TOPICS[idx + 1];
  const jump = (i: number) => document.getElementById(`sec-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/grammar" className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-mute-500 hover:text-ink-700"><ArrowLeft size={15} /> Ngữ pháp</Link>

      <section className="rounded-[2rem] bg-lav-400 p-6 text-white sm:p-8">
        <span className="text-xs font-semibold text-lav-100">Chủ đề {idx + 1}/{TOPICS.length} · {topic.english}</span>
        <h1 className="h-display mt-2 text-2xl font-semibold sm:text-3xl">{topic.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-white/85">{topic.summary}</p>
      </section>

      <nav className="mt-4 flex flex-wrap gap-2" aria-label="Mục lục">
        {topic.sections.map((s, i) => (
          <button key={i} type="button" onClick={() => jump(i)} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink-700 shadow-sm ring-1 ring-paper-200 hover:ring-lav-300">
            {s.title.replace(/^\d+\.\s*/, "")}
          </button>
        ))}
        <button type="button" onClick={() => jump(topic.sections.length)} className="rounded-full bg-ink-800 px-3 py-1.5 text-xs font-semibold text-white">Tự kiểm tra</button>
      </nav>

      <div className="mt-6 space-y-6">
        {topic.sections.map((s, i) => (
          <section key={i} id={`sec-${i}`} className="card scroll-mt-24 p-5 sm:p-6">
            <h2 className="h-display text-lg font-semibold text-ink-800">{s.title}</h2>
            <div className="mt-4 space-y-4">{s.blocks.map((b, j) => <BlockView key={j} b={b} />)}</div>
          </section>
        ))}

        <section id={`sec-${topic.sections.length}`} className="scroll-mt-24">
          <Quiz key={topic.id} items={topic.quiz} />
        </section>

        <div className="card flex flex-col items-start gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm text-mute-500">{done ? `Bạn đã đánh dấu ôn xong chủ đề này.` : "Đọc hết và làm phần tự kiểm tra rồi đánh dấu đã ôn."}</span>
          <button type="button" onClick={() => setGrammarDone(topic.id, !done)} className={clsx("btn shrink-0", done ? "bg-paper-200 text-ink-700 hover:bg-paper-300" : "btn-primary")}>
            {done ? <><RotateCcw size={16} /> Bỏ đánh dấu</> : <><CheckCircle2 size={16} /> Đánh dấu đã ôn</>}
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {prev ? (
            <Link href={`/grammar/${prev.id}`} className="card p-4 text-sm transition hover:shadow-lift"><span className="text-xs text-mute-400">← Chủ đề trước</span><span className="mt-1 block font-semibold text-ink-800">{prev.title}</span></Link>
          ) : <span />}
          {next && (
            <Link href={`/grammar/${next.id}`} className="card p-4 text-right text-sm transition hover:shadow-lift"><span className="text-xs text-mute-400">Chủ đề tiếp →</span><span className="mt-1 block font-semibold text-ink-800">{next.title}</span></Link>
          )}
        </div>
      </div>
    </div>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "p":
      return <p className="text-[15px] leading-relaxed text-ink-700"><Rich text={b.text} /></p>;
    case "note":
      return (
        <div className="flex gap-3 rounded-2xl bg-lemon-100 p-4 text-sm leading-relaxed text-ink-800">
          <Lightbulb size={18} className="mt-0.5 shrink-0 text-ink-700" />
          <span><b>Nhớ nhanh: </b><Rich text={b.text} /></span>
        </div>
      );
    case "formula":
      return (
        <div className="space-y-2">
          {b.items.map((f, i) => (
            <div key={i} className="flex gap-2.5 overflow-x-auto rounded-xl bg-ink-800 px-4 py-2.5 text-[13px] font-medium leading-relaxed text-white">
              <Sigma size={15} className="mt-0.5 shrink-0 text-peach-300" />
              <span className="whitespace-pre-wrap">{f}</span>
            </div>
          ))}
        </div>
      );
    case "table":
      return (
        <>
        {/* Phones: one card per row, each cell labelled by its column. */}
        <div className="space-y-2 sm:hidden">
          {b.rows.map((r, i) => (
            <div key={i} className="rounded-2xl p-3.5 ring-1 ring-paper-200">
              <p className="font-semibold text-ink-800"><Rich text={r[0]} /></p>
              {r.slice(1).map((c, j) => (
                <p key={j} className="mt-1.5 text-sm leading-relaxed text-ink-700">
                  <span className="mr-1 text-[11px] font-semibold uppercase tracking-wide text-mute-400">{b.head[j + 1]}:</span><Rich text={c} />
                </p>
              ))}
            </div>
          ))}
        </div>
        <div className="hidden overflow-x-auto sm:block">
          <table className="w-full border-separate border-spacing-0 overflow-hidden rounded-2xl text-left text-sm ring-1 ring-paper-200">
            <thead>
              <tr>{b.head.map((h, i) => <th key={i} className="bg-paper-200 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-mute-500">{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} className="align-top">
                  {r.map((c, j) => <td key={j} className={clsx("border-t border-paper-200 px-3 py-2.5 leading-relaxed", j === 0 ? "font-semibold text-ink-800" : "text-ink-700")}><Rich text={c} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </>
      );
    case "examples":
      return (
        <ul className="space-y-2.5">
          {b.items.map((e, i) => (
            <li key={i} className="rounded-2xl border border-lav-100 bg-lav-50/60 p-3.5">
              {e.tag && <span className="mb-1.5 inline-block rounded-full bg-lav-400 px-2 py-0.5 text-[11px] font-semibold text-white">{e.tag}</span>}
              <p className="text-[15px] font-medium leading-relaxed text-ink-800">{e.en}</p>
              {e.vi && <p className="mt-1 text-sm text-mute-500">{e.vi}</p>}
            </li>
          ))}
        </ul>
      );
    case "mistakes":
      return (
        <ul className="space-y-2.5">
          {b.items.map((m, i) => (
            <li key={i} className="rounded-2xl bg-paper-100 p-3.5 ring-1 ring-paper-200">
              <p className="flex gap-2 text-[15px] text-ink-700"><XCircle size={17} className="mt-0.5 shrink-0 text-peach-500" /><span className="line-through decoration-peach-400/70">{m.wrong}</span></p>
              <p className="mt-1.5 flex gap-2 text-[15px] font-medium text-ink-800"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-lav-500" /><span>{m.right}</span></p>
              <p className="mt-1.5 pl-[25px] text-sm text-mute-500">{m.why}</p>
            </li>
          ))}
        </ul>
      );
    case "tips":
      return (
        <ul className="space-y-2.5">
          {b.items.map((tip, i) => {
            const S = SKILL[tip.skill];
            return (
              <li key={i} className="flex gap-3 rounded-2xl p-3.5 ring-1 ring-paper-200">
                <span className={clsx("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", S.cls)}><S.icon size={17} /></span>
                <span className="min-w-0 text-sm leading-relaxed text-ink-700"><b className="block text-ink-800">{tip.skill}</b><Rich text={tip.text} /></span>
              </li>
            );
          })}
        </ul>
      );
  }
}

/* ───────────── quick self-check ───────────── */

function Quiz({ items }: { items: QuizItem[] }) {
  const [seed, setSeed] = useState(0);
  const orders = useMemo(() => items.map((q) => shuffle(q.options.map((_, i) => i))), [items, seed]);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const answered = Object.keys(picked).length;
  const correct = items.filter((q, i) => picked[i] === q.answer).length;

  return (
    <div className="card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="h-display flex items-center gap-2 text-lg font-semibold text-ink-800"><AlertTriangle size={18} className="text-peach-500" /> Tự kiểm tra nhanh</h2>
        <span className="text-sm font-semibold text-mute-500">{correct}/{items.length} đúng</span>
      </div>
      <p className="mt-1 text-sm text-mute-500">Chọn đáp án – kết quả và giải thích hiện ngay.</p>
      <ol className="mt-4 space-y-5">
        {items.map((q, i) => {
          const p = picked[i];
          const shown = p !== undefined;
          return (
            <li key={i}>
              <p className="font-medium text-ink-800">{i + 1}. {q.prompt}</p>
              <div className="mt-2 grid gap-2">
                {orders[i].map((oi, k) => {
                  const isAns = oi === q.answer;
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={shown}
                      onClick={() => setPicked((m) => ({ ...m, [i]: oi }))}
                      className={clsx(
                        "flex items-start gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm ring-1 transition",
                        !shown && "ring-paper-200 hover:bg-paper-100 hover:ring-lav-300",
                        shown && isAns && "bg-lav-50 font-semibold text-ink-900 ring-lav-400",
                        shown && !isAns && p === oi && "bg-peach-50 text-ink-700 ring-peach-400",
                        shown && !isAns && p !== oi && "text-mute-400 ring-paper-200",
                      )}
                    >
                      <span className="font-semibold text-mute-400">{"ABCD"[k]}</span>
                      <span className="flex-1">{q.options[oi]}</span>
                      {shown && isAns && <CheckCircle2 size={17} className="shrink-0 text-lav-500" />}
                      {shown && !isAns && p === oi && <XCircle size={17} className="shrink-0 text-peach-500" />}
                    </button>
                  );
                })}
              </div>
              {shown && <p className={clsx("mt-2 rounded-xl px-3.5 py-2 text-sm", p === q.answer ? "bg-lav-50 text-ink-700" : "bg-peach-50 text-ink-700")}><b>{p === q.answer ? "Chính xác. " : "Chưa đúng. "}</b>{q.explain}</p>}
            </li>
          );
        })}
      </ol>
      {answered === items.length && (
        <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl bg-ink-800 p-4 text-white">
          <span className="flex-1 text-sm">Bạn đúng <b>{correct}/{items.length}</b> câu. {correct === items.length ? "Tuyệt vời!" : "Đọc lại phần lỗi hay gặp rồi thử lại nhé."}</span>
          <button type="button" onClick={() => { setPicked({}); setSeed((s) => s + 1); }} className="btn bg-white/10 text-white hover:bg-white/20"><RotateCcw size={15} /> Làm lại</button>
        </div>
      )}
    </div>
  );
}

