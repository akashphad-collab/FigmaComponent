import MetricsCard from "@/components/ui/metrics-card";
import TrendIndicator from "@/components/ui/trend-indicator";

export default function MetricsSamples() {
  return (
    <div className="p-10 bg-gray-50 min-h-screen space-y-10">
      <h1 className="text-2xl font-semibold">Metrics Components</h1>

      {/* METRICS CARD */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MetricsCard
          title="Messages sent"
          value="237k"
          trendValue="50%"
          trendType="up"
        />

        <MetricsCard
          title="Messages failed"
          value="12k"
          trendValue="50%"
          trendType="down"
        />
      </div>

      {/* TREND INDICATOR */}
      <div className="bg-white p-8 rounded-xl shadow space-y-4 max-w-lg">
        <TrendIndicator value="50%" type="up" />
        <TrendIndicator value="50%" type="down" />
      </div>
    </div>
  );
}
