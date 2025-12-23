"use client";

import TrendIndicator from "./trend-indicator";

interface MetricsCardProps {
  title: string;
  value: string;
  trendValue?: string;
  trendType?: "up" | "down";
}

export default function MetricsCard({
  title,
  value,
  trendValue,
  trendType = "up",
}: MetricsCardProps) {
  return (
    <div className="bg-white border rounded-xl shadow-sm p-6 w-full">
      {/* TITLE */}
      <p className="text-gray-500 text-sm">{title}</p>

      {/* VALUE */}
      <h2 className="text-4xl font-semibold mt-2">{value}</h2>

      {/* DIVIDER */}
      {trendValue && (
        <>
          <div className="border-t my-4" />
          <TrendIndicator value={trendValue} type={trendType} />
        </>
      )}
    </div>
  );
}
