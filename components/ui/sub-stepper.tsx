import { Check } from "lucide-react";
import { StepStatus } from "./types";

interface SubStep {
  label: string;
  status: StepStatus;
}

export function SubStepper({ steps }: { steps: SubStep[] }) {
  return (
    <div className="pl-6 border-l border-gray-300 space-y-4">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-3">
          <div
            className={`w-4 h-4 rounded-full flex items-center justify-center
              ${
                step.status === "completed"
                  ? "bg-green-500 text-white"
                  : step.status === "active"
                  ? "border-2 border-green-500"
                  : "border border-gray-400"
              }
            `}
          >
            {step.status === "completed" && <Check size={10} />}
          </div>

          <span className="text-sm">{step.label}</span>
        </div>
      ))}
    </div>
  );
}
