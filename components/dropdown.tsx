"use client";

import { useRef } from "react";
import { ChevronDown } from "lucide-react";

type Option = {
  label: string;
  value: string;
};

type DropdownProps = {
  id: string;
  label: string;
  placeholder?: string;
  options: Option[];
  value?: string[];
  onChange?: (val: string[]) => void;
  multiple?: boolean;
  state?: "success" | "error" | "disabled";
  message?: string;

  openDropdown: string | null;
  setOpenDropdown: (id: string | null) => void;
};

export default function Dropdown({
  id,
  label,
  placeholder = "Select",
  options,
  value = [],
  onChange,
  multiple = false,
  state,
  message,
  openDropdown,
  setOpenDropdown,
}: DropdownProps) {
  const ref = useRef<HTMLDivElement>(null);

  const isOpen = openDropdown === id;

  const toggleDropdown = () => {
    if (state === "disabled") return;
    setOpenDropdown(isOpen ? null : id);
  };

  const selectOption = (val: string) => {
    if (!onChange) return;

    if (multiple) {
      if (value.includes(val)) {
        onChange(value.filter((v) => v !== val));
      } else {
        onChange([...value, val]);
      }
    } else {
      onChange([val]);
      setOpenDropdown(null);
    }
  };

  const borderColor =
    state === "success"
      ? "border-green-500"
      : state === "error"
      ? "border-red-500"
      : "border-gray-300";

  const disabledClass =
    state === "disabled" ? "bg-gray-100 cursor-not-allowed opacity-60" : "";

  return (
    <div className="space-y-1 w-full relative">
      {/* Label */}
      <label className="text-sm font-medium">{label}</label>

      {/* Select Box */}
      <div
        className={`w-full border rounded-lg px-3 py-2 flex items-center justify-between cursor-pointer ${borderColor} ${disabledClass}`}
        onClick={toggleDropdown}
      >
        <div className="flex flex-wrap gap-2">
          {multiple && value.length > 0 ? (
            value.map((v) => (
              <span
                key={v}
                className="px-2 py-1 text-xs bg-gray-200 rounded-md"
              >
                {options.find((o) => o.value === v)?.label}
              </span>
            ))
          ) : (
            <span className="text-gray-500">
              {value.length > 0
                ? options.find((o) => o.value === value[0])?.label
                : placeholder}
            </span>
          )}
        </div>

        <ChevronDown className="w-4 h-4 text-gray-500" />
      </div>

      {/* Dropdown List */}
      {isOpen && (
        <div
          className="
          absolute left-0 top-full mt-1 
          w-full 
          bg-white border border-gray-300 shadow-md 
          rounded-xl 
          max-h-48 overflow-auto z-50
        "
        >
          {options.map((opt) => (
            <div
              key={opt.value}
              className={`px-4 py-3 text-sm cursor-pointer hover:bg-gray-100
              ${value.includes(opt.value) ? "bg-gray-50" : ""}
            `}
              onClick={() => selectOption(opt.value)}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}

      {/* Message */}
      {message && (
        <p
          className={`text-xs ${
            state === "success"
              ? "text-green-600"
              : state === "error"
              ? "text-red-600"
              : "text-gray-500"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
