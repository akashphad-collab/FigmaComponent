"use client";

export default function Radio({
  name,
  value,
  checked,
  onChange,
  label,
  disabled = false,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  label?: string;
  disabled?: boolean;
}) {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <input
        type="radio"
        name={name}
        value={value}
        disabled={disabled}
        checked={checked}
        onChange={() => onChange(value)}
        className="h-4 w-4 accent-blue-600 disabled:opacity-50"
      />
      {label && <span className={disabled ? "text-gray-400" : ""}>{label}</span>}
    </label>
  );
}
