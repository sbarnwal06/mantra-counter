import { useState } from "react";

export default function EditMantraModal({ mantra, onSave, onClose }) {
  const [text, setText] = useState(mantra.text);
  const [target, setTarget] = useState(mantra.target);

  const handleSave = () => {
    if (!text.trim()) return;
    onSave({ ...mantra, text: text.trim(), target: Number(target) });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-6 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-sm space-y-4">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100">Edit mantra</h2>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-lg px-3 py-2 focus:outline-none focus:border-gray-600"
        />
        <input
          type="number"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          min={1}
          className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 rounded-lg px-3 py-2 focus:outline-none focus:border-gray-600"
        />
        <div className="flex gap-2 justify-end">
          <button onClick={onClose} className="px-4 py-2 text-gray-500 dark:text-gray-300">
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}