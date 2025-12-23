"use client";

import { cn } from "@/lib/utils";

export default function Toggle({
  checked,
  onChange,
  disabled = false,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div
      onClick={() => !disabled && onChange(!checked)}
      className={cn(
        "relative w-11 h-6 rounded-full cursor-pointer transition-all",
        checked ? "bg-blue-600" : "bg-gray-300",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <div
        className={cn(
          "absolute top-1 left-1 h-4 w-4 bg-white rounded-full transition-all",
          checked && "translate-x-5"
        )}
      />
    </div>
  );
}
