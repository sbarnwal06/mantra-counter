import { useState, useCallback, useEffect } from "react";
import ProgressRing from "../ProgressRing/ProgressRing";
import EditMantraModal from "../EditMantraModal/EditMantraModal";
import { playTick } from "../../utils/playTick";
import { computeStreak, todayCount } from "../../utils/dateHelpers";
import { useVoiceChant } from "../../hooks/useVoiceChant";

export default function MantraCard({ mantra, onIncrement, onReset, onRemove, onEdit, muted }) {
  const [editing, setEditing] = useState(false);

  const streak = computeStreak(mantra.history);
  const today = todayCount(mantra.history);
  const completed = mantra.count >= mantra.target;

  const handleIncrement = useCallback(() => {
    playTick(muted);
    if (navigator.vibrate) navigator.vibrate(30);
    onIncrement();
  }, [onIncrement, muted]);

  const { isSupported, isListening, start, stop, error, lastHeard } = useVoiceChant(
    mantra.text,
    handleIncrement
  );

  useEffect(() => {
    if (isListening && mantra.count >= mantra.target) {
      stop();
    }
  }, [mantra.count, mantra.target, isListening, stop]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 space-y-4">
      <div className="flex justify-between items-center">
        <span className="font-medium text-gray-800 dark:text-gray-100">{mantra.text}</span>
        <div className="flex gap-2">
          <button onClick={() => setEditing(true)} className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm">✎</button>
          <button onClick={onRemove} className="text-gray-400 hover:text-red-500 text-sm">✕</button>
        </div>
      </div>

      {/* Big round chant button */}
      <div className="flex flex-col items-center gap-3 py-2">
        <button
          onClick={handleIncrement}
          className="w-40 h-40 rounded-full bg-gray-800 dark:bg-gray-700 text-white flex items-center justify-center shadow-lg hover:bg-gray-700 dark:hover:bg-gray-600 active:scale-95 transition select-none"
        >
          <span className="text-lg font-medium">Chant</span>
        </button>

        <div className="text-center">
          <div className="text-4xl font-bold text-gray-800 dark:text-gray-100">{mantra.count}</div>
          <div className="text-sm text-gray-400">/ {mantra.target}</div>
        </div>
      </div>

      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        Today: {today} {streak > 0 && `· 🔥 ${streak} day streak`}
      </p>

      {completed && <p className="text-center text-sm text-green-600 font-medium">Target reached 🎉</p>}
      {error && <p className="text-center text-xs text-red-500">Mic error: {error}</p>}
      {isListening && lastHeard && (
        <p className="text-center text-xs text-gray-400 italic">Heard: "{lastHeard}"</p>
      )}

      <div className="flex gap-2 justify-center flex-wrap">
        <button
          onClick={onReset}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 dark:text-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 active:scale-95 transition"
        >
          Reset
        </button>
        {isSupported && (
          <button
            onClick={isListening ? stop : start}
            className={`px-4 py-2 rounded-lg transition active:scale-95 ${
              isListening ? "bg-red-500 text-white hover:bg-red-600" : "bg-gray-200 dark:bg-gray-700 dark:text-gray-200 text-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            {isListening ? "🎙️ Listening... (tap to stop)" : "🎙️ Voice Chant"}
          </button>
        )}
      </div>

      {editing && <EditMantraModal mantra={mantra} onSave={onEdit} onClose={() => setEditing(false)} />}
    </div>
  );
}