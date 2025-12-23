"use client";

import { cn } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";

type TextAreaState = "default" | "success" | "error" | "disabled";

interface TextAreaProps {
  label?: string;
  optional?: boolean;
  action?: React.ReactNode;
  description?: string;
  message?: string;
  maxLength?: number;
  state?: TextAreaState;
  className?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export default function TextArea({
  label = "Label",
  action,
  message,
  maxLength = 100,
  state = "default",
  value = "",
  onChange,
  className,
}: TextAreaProps) {
  const disabled = state === "disabled";
  const isError = state === "error";
  const isSuccess = state === "success";

  return (
    <div className={cn("space-y-1", className)}>
      {/* Label Row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">{label}</label>
        </div>

        {action && <div>{action}</div>}
      </div>

      {/* Textarea */}
      <Textarea
        disabled={disabled}
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className={cn(
          "min-h-[90px]",
          isError && "border-red-500 focus-visible:ring-red-500",
          isSuccess && "border-green-500 focus-visible:ring-green-500",
          disabled && "opacity-50 cursor-not-allowed"
        )}
        placeholder="Placeholder text"
      />

      {/* Footer row */}
      <div className="flex items-center justify-between text-xs">
        <p
          className={cn(
            isError && "text-red-500",
            isSuccess && "text-green-600"
          )}
        >
          {message}
        </p>
        <p className="text-gray-500">{value.length} / {maxLength}</p>
      </div>
    </div>
  );
}
