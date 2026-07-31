import { useLocalStorage } from "./hooks/useLocalStorage";
import { useDarkMode } from "./hooks/useDarkMode";
import { todayKey } from "./utils/dateHelpers";

import MantraList from "./components/MantraList/MantraList";
import AddMantraForm from "./components/AddMantraForm/AddMantraForm";
import DarkModeToggle from "./components/DarkModeToggle/DarkModeToggle";
import BackupControls from "./components/BackupControls/BackupControls";
import MuteToggle from "./components/MuteToggle/MuteToggle";
// import InstallBanner from "./components/InstallBanner";

export default function App() {
  const [mantras, setMantras] = useLocalStorage("mantras", []);
  const [isDark, setIsDark] = useDarkMode();
  const [muted, setMuted] = useLocalStorage("muted", false);

  const addMantra = (text, target) => {
    setMantras([...mantras, { id: crypto.randomUUID(), text, count: 0, target: target || 108, history: [] }]);
  };

  const increment = (id) => {
    setMantras(mantras.map(m => m.id === id ? { ...m, count: m.count + 1, history: [...m.history, todayKey()] } : m));
  };

  const reset = (id) => setMantras(mantras.map(m => m.id === id ? { ...m, count: 0 } : m));
  const remove = (id) => setMantras(mantras.filter(m => m.id !== id));
  const edit = (updated) => setMantras(mantras.map(m => m.id === updated.id ? { ...m, text: updated.text, target: updated.target } : m));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 transition-colors">
      <div className="fixed top-4 right-4 flex gap-2">
        <MuteToggle muted={muted} setMuted={setMuted} />
        <DarkModeToggle isDark={isDark} setIsDark={setIsDark} />
      </div>
      <div className="max-w-md mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 text-center">Mantra Counter</h1>
        {/* <InstallBanner /> */}
        <AddMantraForm onAdd={addMantra} />
        <MantraList mantras={mantras} onIncrement={increment} onReset={reset} onRemove={remove} onEdit={edit} muted={muted} />
        <BackupControls mantras={mantras} setMantras={setMantras} />
      </div>
    </div>
  );
}