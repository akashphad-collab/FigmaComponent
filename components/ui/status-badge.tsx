"use client";

import { cn } from "@/lib/utils";

type Variant = "outline" | "soft" | "text";
type Color = "red" | "orange" | "green" | "blue" | "gray";

interface StatusBadgeProps {
  label?: string;
  variant?: Variant;
  color?: Color;
  dot?: boolean;
}

const colorMap = {
  red: {
    outline: "border-red-300 text-red-600",
    soft: "bg-red-100 text-red-600",
    text: "text-red-600",
    dot: "bg-red-500",
  },
  orange: {
    outline: "border-orange-300 text-orange-600",
    soft: "bg-orange-100 text-orange-600",
    text: "text-orange-600",
    dot: "bg-orange-500",
  },
  green: {
    outline: "border-green-300 text-green-600",
    soft: "bg-green-100 text-green-600",
    text: "text-green-600",
    dot: "bg-green-500",
  },
  blue: {
    outline: "border-blue-300 text-blue-600",
    soft: "bg-blue-100 text-blue-600",
    text: "text-blue-600",
    dot: "bg-blue-500",
  },
  gray: {
    outline: "border-gray-300 text-gray-600",
    soft: "bg-gray-100 text-gray-600",
    text: "text-gray-600",
    dot: "bg-gray-500",
  },
};

export default function StatusBadge({
  label = "Status",
  variant = "outline",
  color = "gray",
  dot = false,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full text-sm font-medium",
        variant === "outline" && "border px-3 py-1",
        variant === "soft" && "px-3 py-1",
        variant === "text" && "px-1",
        colorMap[color][variant]
      )}
    >
      {dot && (
        <span
          className={cn(
            "w-2 h-2 rounded-full",
            colorMap[color].dot
          )}
        />
      )}
      {label}
    </span>
  );
}
