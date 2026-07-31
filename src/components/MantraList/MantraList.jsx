import MantraCard from "../MantraCard/MantraCard";

export default function MantraList({ mantras, onIncrement, onReset, onRemove, onEdit, muted }) {
  if (mantras.length === 0) {
    return <p className="text-center text-gray-400">No mantras yet. Add one above.</p>;
  }

  return (
    <div className="space-y-4">
      {mantras.map((m) => (
        <MantraCard
          key={m.id}
          mantra={m}
          onIncrement={() => onIncrement(m.id)}
          onReset={() => onReset(m.id)}
          onRemove={() => onRemove(m.id)}
          onEdit={onEdit}
          muted={muted}
        />
      ))}
    </div>
  );
}