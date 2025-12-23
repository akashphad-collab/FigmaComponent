import Card from "@/components/ui/card";

export default function CardsPage() {
  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-lg font-medium mb-6">Cards</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Default */}
        <Card title="Title" description="Description" />

        {/* Hover */}
        <Card title="Title" description="Description" variant="hover" />

        {/* Large container card */}
        <div className="row-span-3">
          <Card
            title="Title"
            description="Description"
            className="h-full p-8"
          >
            <div className="mt-10 flex justify-center">
              <Card
                title="Title"
                description="Description"
                variant="muted"
                className="w-52 h-52 flex flex-col justify-center"
              />
            </div>
          </Card>
        </div>

        {/* Normal */}
        <Card title="Title" description="Description" />

        {/* Normal */}
        <Card title="Title" description="Description" />

        {/* Muted */}
        <Card title="Title" description="Description" variant="muted" />

        {/* Selected */}
        <Card title="Title" description="Description" variant="selected" />
      </div>
    </div>
  );
}
