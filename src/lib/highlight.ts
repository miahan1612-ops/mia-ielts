// Finds the headword (or one of its synonyms) inside a sentence, tolerating
// simple inflections: alleviate → alleviated, rise → rose is NOT matched.
function escape(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function stem(token: string) {
  const t = token.toLowerCase();
  if (t.length <= 3) return escape(t);
  if (/(e|y)$/.test(t)) return escape(t.slice(0, -1));
  return escape(t);
}

export function wordRegex(phrase: string): RegExp {
  const tokens = phrase.replace(/[()]/g, "").split(/\s+/).filter(Boolean);
  const body = tokens.map((t) => `${stem(t)}[a-z']*`).join("\\s+");
  return new RegExp(`\\b${body}`, "i");
}

/** Returns [before, match, after] or null if not found. */
export function findInSentence(sentence: string, candidates: string[]): [string, string, string] | null {
  for (const c of candidates) {
    if (!c) continue;
    const m = sentence.match(wordRegex(c));
    if (m && m.index !== undefined) {
      return [sentence.slice(0, m.index), m[0], sentence.slice(m.index + m[0].length)];
    }
  }
  return null;
}
