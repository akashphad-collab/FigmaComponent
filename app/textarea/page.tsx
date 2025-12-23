"use client";

import TextArea from "@/components/text-area";
import { useState } from "react";

export default function TextAreaPage() {
  const [value1, setValue1] = useState("");
  const [value2, setValue2] = useState("");
  const [value3, setValue3] = useState("");
  const [value4, setValue4] = useState("");

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">TextArea Examples</h1>

      <div className="p-8 bg-white rounded-xl shadow space-y-10">
        {/* 2 x 2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* TextArea 1 */}
          <TextArea
            label="TextArea 1"
            state="disabled"
            value={value1}
            onChange={(val) => {
              setValue1(val);
              console.log("Value 1:", val);
            }}
          />

          {/* TextArea 2 */}
          <TextArea
            label="TextArea 2"
            value={value2}
            onChange={(val) => {
              setValue2(val);
              console.log("Value 2:", val);
            }}
          />

          {/* TextArea 3 */}
          <TextArea
            label="TextArea 3"
            value={value3}
            state="success"
            onChange={(val) => {
              setValue3(val);
              console.log("Value 3:", val);
            }}
          />

          {/* TextArea 4 */}
          <TextArea
            label="TextArea 4"
            value={value4}
             state="error"
            onChange={(val) => {
              setValue4(val);
              console.log("Value 4:", val);
            }}
          />

        </div>

        {/* Button to Print All Values */}
        <button
          className="px-4 py-2 mt-4 bg-blue-600 text-white rounded-lg"
          onClick={() => {
            console.log("---------------");
            console.log("TextArea 1:", value1);
            console.log("TextArea 2:", value2);
            console.log("TextArea 3:", value3);
            console.log("TextArea 4:", value4);
          }}
        >
          Print All Values
        </button>
      </div>
    </div>
  );
}
