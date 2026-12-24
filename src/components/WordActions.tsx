import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, BookmarkCheck, CheckCircle2, Gamepad2, Loader2 } from "lucide-react";
import clsx from "clsx";
import { SpeakButton } from "./Speak";
import { StatusChip } from "./ui";
import { markLearned, toggleSaved } from "@/lib/learning";
import { effectiveStatus } from "@/lib/srs";
import type { UserWord } from "@/lib/types";

export function WordActions({ wordId, word, setSlug, initial, isStudent }: { wordId: string; word: string; setSlug: string; initial?: UserWord; isStudent: boolean }) {
  const [row, setRow] = useState<UserWord | undefined>(initial);
  const [busy, setBusy] = useState<"save" | "learn" | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const router = useRouter();
  const status = effectiveStatus(row);

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }

  async function onSave() {
    setBusy("save");
    try {
      const r = await toggleSaved(wordId, row);
      setRow(r);
      flash(r.saved ? "Đã thêm vào My Vocabulary" : "Đã bỏ khỏi My Vocabulary");
    } finally { setBusy(null); }
  }

  async function onLearn() {
    setBusy("learn");
    try {
      const { row: r, xp } = await markLearned(wordId, row);
      setRow(r);
      flash(xp ? `Đã đánh dấu đã học · +${xp} XP` : "Từ này đã nằm trong lịch ôn tập");
      router.refresh();
    } finally { setBusy(null); }
  }

  return (
    <div className="relative">
      <div className="flex flex-wrap items-center gap-2">
        <SpeakButton text={word} label="Listen" className="btn-soft" />
        {isStudent && (
          <>
            <button onClick={onSave} disabled={busy !== null} className={clsx("btn-outline", row?.saved && "border-lav-300 bg-lav-50")}>
              {busy === "save" ? <Loader2 size={16} className="animate-spin" /> : row?.saved ? <BookmarkCheck size={16} className="text-lav-500" /> : <Bookmark size={16} />}
              {row?.saved ? "Saved" : "Add to My Vocabulary"}
            </button>
            <button onClick={onLearn} disabled={busy !== null || status !== "new"} className="btn-outline">
              {busy === "learn" ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} className={status !== "new" ? "text-lav-500" : ""} />}
              {status === "new" ? "Mark as Learned" : "Learned"}
            </button>
            <Link href={`/practice/flashcards?word=${wordId}&set=${setSlug}`} className="btn-primary">
              <Gamepad2 size={16} /> Practice this word
            </Link>
            <span className="ml-1"><StatusChip status={status} /></span>
          </>
        )}
      </div>
      {toast && (
        <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 animate-fade-up rounded-xl bg-ink-800 px-4 py-2.5 text-sm font-medium text-paper-100 shadow-lift lg:bottom-8">
          {toast}
        </div>
      )}
    </div>
  );
}
