import Link from "next/link";
import { ArrowLeft, ArrowRight, Lightbulb } from "lucide-react";
import { WordActions } from "@/components/WordActions";
import { Highlight } from "@/components/Highlight";
import type { Word } from "@/lib/types";
import { library } from "@/lib/data";
import { getState } from "@/lib/store";

export function WordPage({ w }: { w: Word }) {
  const lib = library();
  const set = lib.setById.get(w.set_id);
  const siblings = lib.wordsBySet.get(w.set_id) ?? [];
  const uw = getState().words[w.id];
  const idx = siblings.findIndex((s) => s.id === w.id);
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx < siblings.length - 1 ? siblings[idx + 1] : null;
  const isVerb = set?.category === "verbs";

  return (
    <div className="mx-auto max-w-3xl">
      <Link href={`/vocabulary/${set?.slug}`} className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-mute-500 hover:text-ink-700">
        <ArrowLeft size={15} /> {set?.group_name} · {set?.title}
      </Link>

      <article className="card overflow-hidden">
        <header className="relative bg-gradient-to-br from-lav-50 via-paper-100 to-white px-6 pb-6 pt-8 sm:px-10">
          <div className="text-sm font-semibold text-lav-500">{w.tag || set?.title}</div>
          <h1 className="h-display mt-2 text-5xl font-semibold text-ink-800 sm:text-6xl">{w.word}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-lg text-ink-600">{w.ipa}</span>
            <span className="chip bg-white text-mute-500 ring-1 ring-paper-300">{w.pos}</span>
          </div>
          {isVerb && w.past_simple && (
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              {[["Base", w.word], ["Past Simple", w.past_simple], ["Past Participle", w.past_participle]].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-white px-3 py-1.5 ring-1 ring-paper-300">
                  <span className="text-xs text-mute-400">{k} </span><span className="font-semibold text-ink-800">{v}</span>
                </div>
              ))}
            </div>
          )}
          <div className="mt-6"><WordActions key={w.id} wordId={w.id} word={w.word} setSlug={set!.slug} initial={uw} isStudent /></div>
        </header>

        <div className="space-y-7 px-6 py-8 sm:px-10">
          <section className="grid gap-6 sm:grid-cols-2">
            <div>
              <div className="label">Meaning</div>
              <p className="text-lg font-semibold text-ink-800">{w.meaning_vi}</p>
            </div>
            <div>
              <div className="label">English definition</div>
              <p className="text-ink-700">{w.definition_en}</p>
            </div>
          </section>

          {w.synonyms.length > 0 && (
            <section>
              <div className="label">{isVerb ? "Paraphrases" : "Synonyms"}</div>
              <div className="flex flex-wrap gap-2">
                {w.synonyms.map((s) => <span key={s} className="rounded-full bg-lav-100 px-3 py-1 text-sm font-semibold text-ink-700">{s}</span>)}
              </div>
            </section>
          )}

          {isVerb && w.usage_note && (
            <section className="rounded-2xl border border-lav-200 bg-lav-50/60 p-5">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink-700"><Lightbulb size={16} className="text-lav-500" /> Cách dùng trong IELTS – phân biệt sắc thái</div>
              <ul className="space-y-1.5 text-sm text-ink-700">
                {w.usage_note.split(";").map((part, i) => {
                  const [head, ...rest] = part.split(":");
                  return rest.length ? (
                    <li key={i}><b className="text-ink-800">{head.trim()}</b>: {rest.join(":").trim()}</li>
                  ) : (
                    <li key={i}>{part.trim()}</li>
                  );
                })}
              </ul>
            </section>
          )}

          {w.collocations.length > 0 && (
            <section>
              <div className="label">Collocations</div>
              <ul className="grid gap-2 sm:grid-cols-2">
                {w.collocations.map((c) => (
                  <li key={c} className="rounded-xl border border-paper-300/80 bg-paper-100 px-3.5 py-2 text-sm font-medium text-ink-800">{c}</li>
                ))}
              </ul>
            </section>
          )}

          <section className="rounded-2xl bg-ink-800 p-6 text-paper-100">
            <div className="mb-2 text-sm font-semibold text-lav-300">Example</div>
            <p className="h-display text-xl leading-relaxed">
              <Highlight sentence={w.example} words={[w.word, ...w.synonyms]} className="bg-lav-300/25 text-lav-100" />
            </p>
            <p className="mt-3 text-sm text-paper-300/75">{w.example_vi}</p>
          </section>
        </div>
      </article>

      <div className="mt-6 flex justify-between gap-3">
        {prev ? <Link href={`/word/${prev.id}`} className="btn-ghost"><ArrowLeft size={16} /> {prev.word}</Link> : <span />}
        {next && <Link href={`/word/${next.id}`} className="btn-ghost">{next.word} <ArrowRight size={16} /></Link>}
      </div>
    </div>
  );
}
