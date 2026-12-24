// The vocabulary library ships beside the page as data.json and is loaded once.
import type { VocabSet, Word } from "./types";

export interface Library {
  sets: VocabSet[];
  words: Word[];
  setById: Map<string, VocabSet>;
  setBySlug: Map<string, VocabSet>;
  wordById: Map<string, Word>;
  wordsBySet: Map<string, Word[]>;
}

let lib: Library | null = null;

export async function loadLibrary(onProgress?: (received: number) => void): Promise<Library> {
  const res = await fetch("./data.json");
  if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    received += value.length;
    onProgress?.(received);
  }
  const bytes = new Uint8Array(received);
  let off = 0;
  for (const c of chunks) { bytes.set(c, off); off += c.length; }
  const text = new TextDecoder().decode(bytes);
  const { sets, words } = JSON.parse(text) as { sets: VocabSet[]; words: Word[] };
  const wordsBySet = new Map<string, Word[]>();
  words.forEach((w) => wordsBySet.set(w.set_id, [...(wordsBySet.get(w.set_id) ?? []), w]));
  lib = {
    sets,
    words,
    setById: new Map(sets.map((s) => [s.id, s])),
    setBySlug: new Map(sets.map((s) => [s.slug, s])),
    wordById: new Map(words.map((w) => [w.id, w])),
    wordsBySet,
  };
  return lib;
}

export function library(): Library {
  if (!lib) throw new Error("Library not loaded");
  return lib;
}
