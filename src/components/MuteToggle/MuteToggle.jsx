export default function MuteToggle({ muted, setMuted }) {
    return (
      <button
        onClick={() => setMuted(!muted)}
        className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-lg"
        aria-label="Toggle sound"
      >
        {muted ? "🔇" : "🔊"}
      </button>
    );
  }