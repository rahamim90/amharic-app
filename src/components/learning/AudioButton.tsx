import { useRef, useState } from "react";

interface AudioButtonProps {
  srcNormal?: string | null;
  srcSlow?: string | null;
  /** Accessible label describing what this plays, e.g. the Hebrew translation. */
  label: string;
}

/**
 * Plays normal/slow-speed audio via the native <audio> element (plan
 * section: "HTML audio element עבור MVP; Web Audio API רק אם יש צורך ממשי").
 * Renders disabled when no approved audio exists yet — the Audio Pipeline
 * (section 12) only ever hands this component approved media_asset URLs.
 */
export function AudioButton({ srcNormal, srcSlow, label }: AudioButtonProps) {
  const [slow, setSlow] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const activeSrc = slow ? srcSlow : srcNormal;
  const hasAudio = Boolean(activeSrc);

  const play = () => {
    if (!audioRef.current || !activeSrc) return;
    audioRef.current.currentTime = 0;
    void audioRef.current.play();
  };

  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={play}
        disabled={!hasAudio}
        aria-label={`השמע הגייה: ${label}`}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-500 text-cream-50 transition-colors hover:bg-teal-600 disabled:cursor-not-allowed disabled:bg-ink-400/40"
      >
        <span aria-hidden="true">🔊</span>
      </button>
      {srcSlow && (
        <button
          type="button"
          onClick={() => setSlow((s) => !s)}
          aria-pressed={slow}
          aria-label="הגייה איטית"
          className={`flex h-9 w-9 items-center justify-center rounded-full text-sm transition-colors ${
            slow ? "bg-gold-400 text-ink-900" : "bg-teal-50 text-teal-600 hover:bg-teal-100"
          }`}
        >
          <span aria-hidden="true">🐢</span>
        </button>
      )}
      {activeSrc && <audio ref={audioRef} src={activeSrc} preload="none" />}
    </div>
  );
}
