"use client";

import { Stepper } from "@/components/ui"; 
import { SubStepper } from "@/components/ui/sub-stepper";

export default function StepperPage() {
  return (
    <div className="grid grid-cols-1 gap-8 bg-white p-10 rounded-xl shadow-sm">
     
      <Stepper
    orientation="vertical"
        steps={[
            { title: "Step",  description: "Description",status: "completed" },
            { title: "Step",  description: "Description",status: "active" },
            { title: "Step", description: "Description", status: "inactive" },
        ]}
        />
       
 <Stepper
        steps={[
          {
            title: "Step",
            description: "Description",
            status: "completed",
          },
          {
            title: "Step",
            description: "Description",
            status: "active",
          },
          {
            title: "Step",
            description: "Description",
            status: "inactive",
          },
        ]}
      />    
      
      </div>
      
  );
}
