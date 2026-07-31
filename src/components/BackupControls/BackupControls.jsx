import { exportData, importData } from "../../utils/backup";

export default function BackupControls({ mantras, setMantras }) {
  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    importData(
      file,
      (data) => {
        setMantras(data);
        alert("Backup restored");
      },
      () => alert("Invalid backup file")
    );
    e.target.value = ""; // reset input so same file can be re-selected later
  };

  return (
    <div className="flex gap-2 justify-center text-sm">
      <button
        onClick={() => exportData(mantras)}
        className="px-3 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 dark:text-gray-200 text-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
      >
        Export backup
      </button>
      <label className="px-3 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 dark:text-gray-200 text-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 cursor-pointer">
        Import backup
        <input type="file" accept=".json" onChange={handleImport} className="hidden" />
      </label>
    </div>
  );
}