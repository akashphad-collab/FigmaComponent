import Tooltip from "@/components/ui/tooltip";

export default function TooltipDemo() {
  return (
    <div className="flex gap-6 p-10">
      <Tooltip content="This is a tooltip" position="top">
        <button className="px-4 py-2 bg-black text-white rounded">
          Hover me
        </button>
      </Tooltip>

      <Tooltip content="This is a tooltip" position="right">
        <span className="underline cursor-pointer">Hover text</span>
      </Tooltip>
    </div>
  );
}
