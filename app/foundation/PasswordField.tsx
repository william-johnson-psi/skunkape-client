import { useState } from "react";

type Props = {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  error?: string;
};

export default function PasswordField({ id, label, value, placeholder, onChange, error }: Props) {
  const [show, setShow] = useState(false);
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block font-medium mb-1">{label}</label>
      <div className="flex gap-2">
        <input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full border rounded px-3 py-2 ${error ? "border-red-600" : ""}`}
        />
        <button type="button" onClick={() => setShow(!show)} className="border rounded px-3 py-2 whitespace-nowrap">
          {show ? "Hide" : "Show"}
        </button>
      </div>
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  );
}
