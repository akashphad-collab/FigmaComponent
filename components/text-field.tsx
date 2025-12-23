import React from "react";
import { cn } from "@/lib/utils";

type TextFieldProps = {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  message?: string;
  state?: "default" | "success" | "error" | "disabled";
  className?: string;
  inputClassName?: string;
};

export default function TextField({
  label,
  placeholder,
  value,
  onChange,
  message,
  state = "default",
  className,
  inputClassName,
}: TextFieldProps) {
  const borderColor =
    state === "success"
      ? "border-green-500"
      : state === "error"
      ? "border-red-500"
      : state === "disabled"
      ? "border-gray-300"
      : "border-gray-300";

  const focusRing =
    state === "success"
      ? "focus:ring-green-500"
      : state === "error"
      ? "focus:ring-red-500"
      : "focus:ring-blue-500";

  const textColor = state === "disabled" ? "text-gray-400" : "text-gray-800";

  return (
    <div className={cn("flex flex-col gap-1 w-full", className)}>
      {label && (
        <label className={cn("text-sm font-medium", state === "disabled" && "text-gray-400")}>
          {label}
        </label>
      )}

      <input
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={state === "disabled"}
        className={cn(
          "h-10 px-3 rounded-md border bg-white outline-none",
          borderColor,
          "focus:border-black",
          focusRing,
          state === "disabled" && "bg-gray-100 cursor-not-allowed",
          inputClassName
        )}
      />

      {message && (
        <p
          className={cn(
            "text-xs mt-1",
            state === "success" && "text-green-600",
            state === "error" && "text-red-600",
            state === "disabled" && "text-gray-400"
          )}
        >
          {message}
        </p>
      )}
    </div>
  );
}
