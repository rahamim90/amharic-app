import { AudioButton } from "@/components/learning/AudioButton";
import { contextTagLabels } from "@/lib/i18n/strings";
import type { ContextTag } from "@/types/content";

export interface WordCardProps {
  fidel: string;
  translitLatin: string;
  translitHebrew: string;
  translationHe: string;
  contextTag?: ContextTag | null;
  audioUrlNormal?: string | null;
  audioUrlSlow?: string | null;
  /**
   * MVP shows transliteration to beginners and lets it be hidden as they
   * progress (plan: "התעתיק מוצג למתחילים, וניתן להסתיר אותו בהדרגה").
   */
  showTransliteration?: boolean;
  className?: string;
}

/**
 * The core content card: fidel script, Latin + Hebrew transliteration, and
 * the Hebrew translation, in one card inside an RTL page. Fidel and Latin
 * transliteration are wrapped with `.fidel-text` / `.latin-text` (dir="ltr"
 * + unicode-bidi: isolate, defined in index.css) so they render correctly
 * left-to-right without dragging the surrounding Hebrew layout with them —
 * the mixed-direction risk flagged in the plan (section 15).
 */
export function WordCard({
  fidel,
  translitLatin,
  translitHebrew,
  translationHe,
  contextTag,
  audioUrlNormal,
  audioUrlSlow,
  showTransliteration = true,
  className = "",
}: WordCardProps) {
  return (
    <div
      className={`rounded-[var(--radius-card)] bg-white p-5 shadow-sm ring-1 ring-ink-900/5 ${className}`}
    >
      <div className="mb-3 flex items-center justify-between">
        {contextTag ? (
          <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-600">
            {contextTagLabels[contextTag]}
          </span>
        ) : (
          <span />
        )}
        <AudioButton srcNormal={audioUrlNormal} srcSlow={audioUrlSlow} label={translationHe} />
      </div>

      <p className="fidel-text mb-1 text-4xl font-semibold leading-tight text-ink-900">{fidel}</p>

      {showTransliteration && (
        <div className="mb-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="latin-text text-sm text-ink-400">{translitLatin}</span>
          <span className="text-sm text-ink-400">· {translitHebrew}</span>
        </div>
      )}

      <p className="text-lg font-medium text-teal-700">{translationHe}</p>
    </div>
  );
}
