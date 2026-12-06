type TimerControlsProps = {
  isPlaying: boolean;
  askToStop: boolean;
  isComplete: boolean;
  onAskToStop: () => void;
  onStop: () => void;
  onTogglePause: () => void;
};

export default function TimerControls({
  isPlaying,
  askToStop,
  isComplete,
  onAskToStop,
  onStop,
  onTogglePause,
}: TimerControlsProps) {
  return (
    <>
      {!isComplete ? (
        <>
          <button
            type="button"
            onClick={askToStop ? onStop : onAskToStop}
            className={askToStop ? "button-ask" : "button"}
          >
            {askToStop ? "Are you sure?" : "Reset"}
          </button>
          <button
            type="button"
            onClick={onTogglePause}
            className="button w-full"
          >
            {isPlaying ? "Pause" : "Resume"}
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={onStop}
          className="w-full button col-span-2"
        >
          Start a new timer
        </button>
      )}
    </>
  );
}
