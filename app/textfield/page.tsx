"use client";

import TextField from "@/components/text-field";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function TextFieldPage() {
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [field1, setField1] = useState("");
    const [field2, setField2] = useState("");

  const [successField, setSuccessField] = useState("");
  const [errorField, setErrorField] = useState("");


  return (
    <div className="p-6 max-w-6xl mx-auto">

      <h1 className="text-2xl font-semibold mb-6">TextField</h1>
    <div className="grid grid-cols-3 gap-6 bg-white p-10 rounded-xl shadow-sm">

      
                <TextField
                label="Label 1"
                placeholder="Placeholder text"
                value={field1}
                onChange={(e) => setField1(e.target.value)}
                />
           

          
                <TextField
                label="Label 2"
                placeholder="Placeholder text"
                value={field2}
                onChange={(e) => setField2(e.target.value)}
                />
            
        
{/* Success + Error */}

    <TextField
      label="Label"
      placeholder="Placeholder text"
      message="Message"
      state="success"
      value={successField}
      onChange={(e) => setSuccessField(e.target.value)}
    />
 
  
    <TextField
      label="Label"
      placeholder="Placeholder text"
      message="Message"
      state="error"
      value={errorField}
      onChange={(e) => setErrorField(e.target.value)}
    />

      <Button
            onClick={() => {
              console.log("Field 1:", field1);
              console.log("Field 2:", field2);
            }}
           >
        Submit
      </Button>     
      

</div>
    

</div>
    
  );
}
