"use client";

import * as React from "react";
import { DayPicker, DateRange } from "react-day-picker";
import { format } from "date-fns";
import { CalendarDays, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

import "react-day-picker/dist/style.css";

type DatePickerState = "default" | "success" | "error" | "disabled";
type DatePickerMode = "date" | "datetime" | "range";

interface DatePickerProps {
  label?: string;

  // date / datetime
  value?: string;
  onChange?: (value: string) => void;

  // range
  startDate?: string;
  endDate?: string;
  onRangeChange?: (range: {
    startDate: string;
    endDate: string;
  }) => void;

  placeholder?: string;
  state?: DatePickerState;
  message?: string;
  mode?: DatePickerMode;
}

export default function DatePicker({
  label = "Label",
  value = "",
  onChange,
  startDate = "",
  endDate = "",
  onRangeChange,
  placeholder = "Select",
  state = "default",
  message,
  mode = "date",
}: DatePickerProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [open, setOpen] = React.useState(false);

  const disabled = state === "disabled";
  const isError = state === "error";
  const isSuccess = state === "success";

  /* ---------------- RANGE MODE ---------------- */
  if (mode === "range") {
    const range: DateRange | undefined =
      startDate && endDate
        ? { from: new Date(startDate), to: new Date(endDate) }
        : startDate
        ? { from: new Date(startDate), to: undefined }
        : undefined;

    return (
      <div className="relative space-y-1 w-full">
        <label className="text-sm font-medium">{label}</label>

        {/* Input */}
        <div
          onClick={() => !disabled && setOpen((v) => !v)}
          className={cn(
            "flex items-center justify-between gap-2 border rounded-lg px-3 py-2 bg-white cursor-pointer",
            "focus-within:ring-2",
            isError && "border-red-500 focus-within:ring-red-500",
            isSuccess && "border-green-500 focus-within:ring-green-500",
            disabled && "bg-gray-100 opacity-60 cursor-not-allowed",
            state === "default" &&
              "border-gray-300 focus-within:ring-blue-500"
          )}
        >
          <span className="text-sm text-gray-700">
            {startDate && endDate
              ? `${format(new Date(startDate), "dd MMM")} – ${format(
                  new Date(endDate),
                  "dd MMM"
                )}`
              : placeholder}
          </span>
          <CalendarDays className="h-4 w-4 text-gray-500" />
        </div>

        {/* Calendar */}
        {open && (
          <div className="absolute z-50 mt-2 rounded-lg border bg-white shadow-lg p-2 scale-95 origin-top">
            <DayPicker
              mode="range"
              selected={range}
              onSelect={(r) => {
                if (!r) return;
                onRangeChange?.({
                  startDate: r.from ? format(r.from, "yyyy-MM-dd") : "",
                  endDate: r.to ? format(r.to, "yyyy-MM-dd") : "",
                });
              }}
              numberOfMonths={1}
              className="text-sm"
              classNames={{
                months: "space-y-2",
                caption: "text-sm",
                nav_button: "h-7 w-7",
                table: "text-sm",
                head_cell: "h-8 w-8",
                cell: "h-8 w-8 p-0",
                day: "h-8 w-8 text-sm",
              }}
            />

            <div className="flex justify-end gap-2 mt-2">
              <button
                onClick={() => {
                  onRangeChange?.({ startDate: "", endDate: "" });
                  setOpen(false);
                }}
                className="px-3 py-1.5 text-xs border rounded-md"
              >
                Reset
              </button>

              <button
                onClick={() => setOpen(false)}
                className="px-3 py-1.5 text-xs bg-black text-white rounded-md"
              >
                Save
              </button>
            </div>
          </div>
        )}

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

  /* ---------------- DATE / DATETIME ---------------- */
  return (
    <div className="space-y-1 w-full">
      <label className="text-sm font-medium">{label}</label>

      <div
        onClick={() => !disabled && inputRef.current?.showPicker()}
        className={cn(
          "flex items-center border rounded-lg px-2 py-2 bg-white cursor-pointer",
          "focus-within:ring-2",
          isError && "border-red-500 focus-within:ring-red-500",
          isSuccess && "border-green-500 focus-within:ring-green-500",
          disabled && "bg-gray-100 opacity-60 cursor-not-allowed",
          state === "default" &&
            "border-gray-300 focus-within:ring-blue-500"
        )}
      >
        <input
          ref={inputRef}
          type={mode === "datetime" ? "datetime-local" : "date"}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.value)}
          className="flex-1 bg-transparent outline-none cursor-pointer appearance-none [&::-webkit-calendar-picker-indicator]:hidden"
          placeholder={placeholder}
        />

        {mode === "datetime" ? (
          <Clock className="h-4 w-4 text-gray-500" />
        ) : (
          <CalendarDays className="h-4 w-4 text-gray-500" />
        )}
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
