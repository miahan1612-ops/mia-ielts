import { findInSentence } from "@/lib/highlight";

/** Renders a sentence with the target word highlighted. */
export function Highlight({ sentence, words, className = "bg-lav-100 text-ink-800" }: { sentence: string; words: string[]; className?: string }) {
  const hit = findInSentence(sentence, words);
  if (!hit) return <>{sentence}</>;
  return (
    <>
      {hit[0]}
      <mark className={`rounded px-1 font-semibold ${className}`}>{hit[1]}</mark>
      {hit[2]}
    </>
  );
}
