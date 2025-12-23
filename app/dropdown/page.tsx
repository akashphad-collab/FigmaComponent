"use client";

import Dropdown from "@/components/dropdown";
import { useState } from "react";

export default function DropdownPage() {
  const [single, setSingle] = useState<string[]>([]);
  const [successSingle, setSuccessSingle] = useState<string[]>([]);
  const [multi, setMulti] = useState<string[]>([]);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const options = [
    { label: "Option 1", value: "o1" },
    { label: "Option 2", value: "o2" },
    { label: "Option 3", value: "o3" },
  ];

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Dropdown</h1>

      <div className="grid grid-cols-1 gap-6">
        <div className="p-10 space-y-8 bg-white rounded-xl shadow-sm">
          <div className="grid grid-cols-2 gap-6">

            {/* Default Dropdown */}
            <Dropdown
              id="ddl1"
              label="Label"
              placeholder="Select"
              options={options}
              value={single}
              onChange={(val) => {
                setSingle(val);
                console.log("Default Dropdown:", val);
              }}
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
            />

            {/* Success Dropdown */}
            <Dropdown
              id="ddl2"
              label="Label"
              placeholder="Select"
              options={options}
              value={successSingle}
              onChange={(val) => {
                setSuccessSingle(val);
                console.log("Success Dropdown:", val);
              }}
              state="success"
              message="Message"
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
            />

            {/* Error Dropdown */}
            <Dropdown
              id="ddl3"
              label="Label"
              placeholder="Select"
              options={options}
              state="error"
              message="Message"
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
            />

            {/* Disabled Dropdown */}
            <Dropdown
              id="ddl4"
              label="Label"
              placeholder="Select"
              options={options}
              state="disabled"
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
            />

            {/* Multi-select Dropdown */}
            <Dropdown
              id="ddl5"
              label="Label"
              placeholder="Select multiple tags"
              options={options}
              value={multi}
              onChange={(val) => {
                setMulti(val);
                console.log("Multi-select Dropdown:", val);
              }}
              multiple
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
            />

          </div>
        </div>
      </div>

      {/* Button to check all values together */}
      <button
        onClick={() => {
          console.log("--------------");
          console.log("Default:", single);
          console.log("Success:", successSingle);
          console.log("Multi:", multi);
        }}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        Print All Dropdown Values
      </button>
    </div>
  );
}
