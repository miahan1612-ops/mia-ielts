import { Volume2 } from "lucide-react";
import clsx from "clsx";

export function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-GB";
  u.rate = 0.9;
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang === "en-GB") ?? window.speechSynthesis.getVoices().find((v) => v.lang.startsWith("en"));
  if (voice) u.voice = voice;
  window.speechSynthesis.speak(u);
}

export function SpeakButton({ text, className, label }: { text: string; className?: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); speak(text); }}
      className={clsx("inline-flex items-center gap-1.5 rounded-full transition hover:bg-lav-100", className ?? "p-2 text-ink-600")}
      aria-label={`Listen to ${text}`}
      title="Listen to pronunciation"
    >
      <Volume2 size={18} />
      {label && <span className="text-sm font-semibold">{label}</span>}
    </button>
  );
}
