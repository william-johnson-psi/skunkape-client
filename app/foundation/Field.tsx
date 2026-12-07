type Props = {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  onChange?: (value: string) => void;
  error?: string;
  type?: string;
  rows?: number;
  max?: string;
  disabled?: boolean;
};

export default function Field({ id, label, value, placeholder, onChange, error, type = "text", rows, max, disabled }: Props) {
  const inputClass = `w-full border rounded px-3 py-2 ${error ? "border-red-600" : ""} ${disabled ? "opacity-60" : ""}`;
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block font-medium mb-1">{label}</label>
      {rows ? (
        <textarea id={id} value={value} placeholder={placeholder} rows={rows} onChange={(e) => onChange && onChange(e.target.value)} className={inputClass} />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          max={max}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => onChange && onChange(e.target.value)}
          className={inputClass}
        />
      )}
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  );
}
