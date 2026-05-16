interface Props {
  options: string[];
  error?: string;
  onAdd: () => void;
  onChange: (idx: number, value: string) => void;
  onRemove: (idx: number) => void;
}

const OptionsEditor = ({ options, error, onAdd, onChange, onRemove }: Props) => (
  <div className="mt-1.5 pl-1">
    {options.map((opt, idx) => (
      <div key={idx} className="flex gap-2 items-center mb-1.5">
        <input
          type="text"
          className="input"
          value={opt}
          onChange={(e) => onChange(idx, e.target.value)}
          placeholder={`Option ${idx + 1}`}
        />
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => onRemove(idx)}
          aria-label="Remove option"
        >
          ×
        </button>
      </div>
    ))}
    {error && <p className="text-red-500 text-xs m-0">{error}</p>}
    <button type="button" className="btn btn-ghost btn-sm" onClick={onAdd}>
      + Add option
    </button>
  </div>
);

export default OptionsEditor;