"use client";

import { ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

type TrendType = "up" | "down";

interface TrendIndicatorProps {
  value: string;          // "50%"
  label?: string;         // "this week"
  type?: TrendType;
}

export default function TrendIndicator({
  value,
  label = "this week",
  type = "up",
}: TrendIndicatorProps) {
  const isUp = type === "up";

  return (
    <div
      className={cn(
        "flex items-center gap-2 text-sm font-medium",
        isUp ? "text-green-600" : "text-red-600"
      )}
    >
      {isUp ? <ArrowUp size={18} /> : <ArrowDown size={18} />}
      <span>
        {value} {label}
      </span>
    </div>
  );
}
