"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { Clock } from "lucide-react";

type TimePickerState = "default" | "success" | "error" | "disabled";

interface TimePickerProps {
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  state?: TimePickerState;
  message?: string;
}

export default function TimePicker({
  label = "Label",
  value = "",
  onChange,
  placeholder = "Select time",
  state = "default",
  message
}: TimePickerProps) {
  
  const inputRef = useRef<HTMLInputElement>(null);

  const disabled = state === "disabled";
  const isError = state === "error";
  const isSuccess = state === "success";

  return (
    <div className="space-y-1 w-full">
      <label className="text-sm font-medium">{label}</label>

      <div
        className={cn(
          "flex items-center border rounded-lg px-3 py-2 bg-white",
          "focus-within:ring-2",
          isError && "border-red-500 focus-within:ring-red-500",
          isSuccess && "border-green-500 focus-within:ring-green-500",
          disabled && "bg-gray-100 opacity-60 cursor-not-allowed",
          state === "default" && "border-gray-300 focus-within:ring-blue-500"
        )}
      >
        <input
          ref={inputRef}
          type="time"
          value={value}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.value)}
          className={cn(
            "flex-1 outline-none bg-transparent cursor-pointer",
            "appearance-none",
            "[&::-webkit-calendar-picker-indicator]:hidden"
          )}
          placeholder={placeholder}
        />

        <Clock
          className="h-5 w-5 text-gray-500 cursor-pointer"
          onClick={() => {
            if (!disabled) inputRef.current?.showPicker();
          }}
        />
      </div>

      {message && (
        <p
          className={cn(
            "text-xs",
            isError && "text-red-600",
            isSuccess && "text-green-600"
          )}
        >
          {message}
        </p>
      )}
    </div>
  );
}
