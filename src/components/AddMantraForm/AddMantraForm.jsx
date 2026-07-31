import { useState, useCallback } from "react";
import { useSpeechToText } from "../../hooks/useSpeechToText";

export default function AddMantraForm({ onAdd }) {
  const [text, setText] = useState("");
  const [target, setTarget] = useState(108);

  const handleDictated = useCallback((transcript) => {
    setText(transcript);
  }, []);

  const { isSupported, isListening, start } = useSpeechToText(handleDictated);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text.trim(), Number(target));
    setText("");
    setTarget(108);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 flex-wrap">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or speak a mantra..."
        className="flex-1 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-lg px-3 py-2 focus:outline-none focus:border-gray-600 min-w-[140px]"
      />
      {isSupported && (
        <button
          type="button"
          onClick={start}
          className={`px-3 py-2 rounded-lg transition ${
            isListening
              ? "bg-red-500 text-white"
              : "bg-gray-200 dark:bg-gray-700 dark:text-gray-200 text-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
          }`}
          title="Speak mantra"
        >
          {isListening ? "🎙️..." : "🎙️"}
        </button>
      )}
      <input
        type="number"
        value={target}
        onChange={(e) => setTarget(e.target.value)}
        className="w-20 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-lg px-2 py-2 text-center focus:outline-none focus:border-gray-600"
        min={1}
      />
      <button
        type="submit"
        className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700"
      >
        Add
      </button>
    </form>
  );
}