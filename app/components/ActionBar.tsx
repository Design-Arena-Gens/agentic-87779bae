import { Flame, Heart, Undo2, X } from "lucide-react";

type ActionBarProps = {
  onSkip: () => void;
  onRewind: () => void;
  onLike: () => void;
  onBoost: () => void;
  canRewind: boolean;
  disabled?: boolean;
};

export function ActionBar({
  onSkip,
  onLike,
  onRewind,
  onBoost,
  canRewind,
  disabled
}: ActionBarProps) {
  const baseButton =
    "flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-slate-900/60 transition-all duration-300 hover:scale-105 active:scale-95";

  return (
    <div className="glass-panel mx-auto mt-8 flex w-full max-w-md items-center justify-around px-6 py-5">
      <button
        type="button"
        onClick={onRewind}
        className={`${baseButton} text-slate-200`}
        disabled={!canRewind || disabled}
        aria-label="Rewind"
      >
        <Undo2 className="h-7 w-7" strokeWidth={2.4} />
      </button>
      <button
        type="button"
        onClick={onSkip}
        className={`${baseButton} h-20 w-20 border-red-500/30 bg-red-500/20 text-red-200 hover:bg-red-500/30`}
        disabled={disabled}
        aria-label="Pass"
      >
        <X className="h-10 w-10" strokeWidth={2.4} />
      </button>
      <button
        type="button"
        onClick={onLike}
        className={`${baseButton} h-20 w-20 border-pink-500/40 bg-pink-500/20 text-pink-100 hover:bg-pink-500/30`}
        disabled={disabled}
        aria-label="Like"
      >
        <Heart className="h-10 w-10" strokeWidth={2.4} fill="currentColor" />
      </button>
      <button
        type="button"
        onClick={onBoost}
        className={`${baseButton} h-16 w-16 border-amber-400/30 bg-amber-400/20 text-amber-100 hover:bg-amber-400/30`}
        disabled={disabled}
        aria-label="Send boost"
      >
        <Flame className="h-7 w-7" strokeWidth={2.4} />
      </button>
    </div>
  );
}
