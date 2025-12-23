import { StepperItem } from "./stepper-item";
import { StepStatus } from "./types";
import { cn } from "@/lib/utils";

interface Step {
  title: string;
  description?: string;
  status: StepStatus;
}

interface StepperProps {
  steps: Step[];
  orientation?: "horizontal" | "vertical";
}

export default function Stepper({
  steps,
  orientation = "horizontal",
}: StepperProps) {
  const vertical = orientation === "vertical";

  return (
    <div
      className={cn(
        vertical
          ? "flex flex-col gap-6"
          : "flex items-center "
      )}
    >
      {steps.map((step, index) => (
        <div key={index} className="flex items-center gap-4">
          <StepperItem {...step} vertical={vertical} />

          {/* Horizontal line */}
          {!vertical && index !== steps.length - 1 && (
            <div
              className={cn(
                "h-px w-20",
                step.status !== "inactive"
                  ? "bg-green-500"
                  : "bg-gray-300"
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
