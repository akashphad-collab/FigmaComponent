import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { StepStatus } from "./types";

interface StepperItemProps {
  title: string;
  description?: string;
  status: StepStatus;
  vertical?: boolean;
}

export function StepperItem({
  title,
  description,
  status,
  vertical = false,
}: StepperItemProps) {
  return (
    <div
      className={cn(
        "flex gap-3",
        vertical ? "items-start" : "items-center"
      )}
    >
      {/* Icon */}
      <div className="flex flex-col items-center">
        <div
          className={cn(
            "w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium",
            status === "completed" && "bg-green-500 text-white",
            status === "active" && "border-2 border-green-500 text-green-600",
            status === "inactive" && "bg-gray-200 text-gray-500"
          )}
        >
          {status === "completed" ? <Check size={14} /> : "1"}
        </div>

        {/* Line */}
        {vertical && (
          <div
            className={cn(
              "w-px h-10 mt-1",
              status !== "inactive" ? "bg-green-500" : "bg-gray-300"
            )}
          />
        )}
      </div>

      {/* Content */}
      <div>
        <p className="text-sm font-medium">{title}</p>
        {description && (
          <p className="text-xs text-gray-500">{description}</p>
        )}
      </div>
    </div>
  );
}
