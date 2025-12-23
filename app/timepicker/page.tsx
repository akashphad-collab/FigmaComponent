"use client";

import { useState } from "react";
import TimePicker from "@/components/timepicker";

export default function TimePage() {
  const [time, setTime] = useState("");

  return (
    <div className="grid grid-cols-3 gap-6 bg-white p-10 rounded-xl shadow-sm">
      <TimePicker
        label="Time"
        value={time}
        onChange={(val) => {
          setTime(val);
          console.log("Selected Time:", val);
        }}
      />

      <TimePicker
        label="Success"
        value={time}
        onChange={setTime}
        state="success"
        message="Looks good!"
      />

      <TimePicker
        label="Error"
        state="error"
        message="Invalid time"
      />

      <TimePicker
        label="Disabled"
        state="disabled"
      />
    </div>
  );
}
