import StatusBadge from "@/components/ui/status-badge";

export default function StatusSamples() {
  return (
    <div className="p-10 space-y-10 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold">Status / Badge Samples</h1>

      <div className="grid grid-cols-3 gap-10 bg-white p-10 rounded-xl shadow">
        
        {/* RED */}
        <StatusBadge color="red" variant="outline" dot />
        <StatusBadge color="red" variant="soft" />
        <StatusBadge color="red" variant="text" />

        {/* ORANGE */}
        <StatusBadge color="orange" variant="outline" dot />
        <StatusBadge color="orange" variant="soft" />
        <StatusBadge color="orange" variant="text" />

        {/* GREEN */}
        <StatusBadge color="green" variant="outline" dot />
        <StatusBadge color="green" variant="soft" />
        <StatusBadge color="green" variant="text" />

        {/* BLUE */}
        <StatusBadge color="blue" variant="outline" dot />
        <StatusBadge color="blue" variant="soft" />
        <StatusBadge color="blue" variant="text" />

        {/* GRAY */}
        <StatusBadge color="gray" variant="outline" dot />
        <StatusBadge color="gray" variant="soft" />
        <StatusBadge color="gray" variant="text" />
      </div>
    </div>
  );
}
