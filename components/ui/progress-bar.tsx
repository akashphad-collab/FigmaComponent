"use client";

import { cn } from "@/lib/utils";

type Color = "red" | "orange" | "green" | "blue" | "gray";
type Size = "sm" | "md" | "lg";

interface ProgressBarProps {
  value: number;          // 0 – 100
  color?: Color;
  size?: Size;
  showLabel?: boolean;
}

const colorMap = {
  red: "bg-red-500",
  orange: "bg-orange-500",
  green: "bg-green-500",
  blue: "bg-blue-500",
  gray: "bg-gray-400",
};

const sizeMap = {
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-4",
};

export default function ProgressBar({
  value,
  color = "blue",
  size = "md",
  showLabel = false,
}: ProgressBarProps) {
  return (
    <div className="w-full space-y-1">
      {showLabel && (
        <div className="flex justify-between text-sm text-gray-600">
          <span>Progress</span>
          <span>{value}%</span>
        </div>
      )}

      <div
        className={cn(
          "w-full bg-gray-200 rounded-full overflow-hidden",
          sizeMap[size]
        )}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-300",
            colorMap[color]
          )}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
