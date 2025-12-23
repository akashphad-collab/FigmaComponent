import ProgressBar from "@/components/ui/progress-bar";

export default function ProgressSamples() {
  return (
    <div className="p-10 space-y-10 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold">Progress Bar Samples</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-10 rounded-xl shadow">
        
        {/* BASIC */}
        <ProgressBar value={25} />
        <ProgressBar value={60} />

        {/* WITH LABEL */}
        <ProgressBar value={40} showLabel />
        <ProgressBar value={60} showLabel />

        {/* COLORS */}
        <ProgressBar value={30} color="red" />
        <ProgressBar value={45} color="orange" />
        <ProgressBar value={40} color="green" />
        <ProgressBar value={90} color="blue" />

        {/* SIZES */}
        <ProgressBar value={50} size="sm" />
        <ProgressBar value={50} size="md" />
        <ProgressBar value={50} size="lg" />

      </div>
    </div>
  );
}
