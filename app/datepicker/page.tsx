"use client";

import DatePicker from "@/components/date-picker";
import { useState } from "react";

export default function DatePickerPage() {
  const [date1, setDate1] = useState("");
  const [date2, setDate2] = useState("");
  const [date3, setDate3] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [range, setRange] = useState({
    startDate: "",
    endDate: "",
  });

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Date Picker</h1>

      <div className="grid grid-cols-2 gap-6 bg-white p-10 rounded-xl shadow-sm">

        {/* Date + Time */}
        <DatePicker
          label="Meeting Time"
          mode="datetime"
          value={dateTime}
          onChange={(val) => {
            setDateTime(val);
            console.log("Date Time:", val);
          }}
        />

        {/* Date Range */}
        <DatePicker
          label="Project Duration"
          mode="range"
          startDate={range.startDate}
          endDate={range.endDate}
          onRangeChange={(val) => {
            setRange(val);
            console.log("Range:", val);
          }}
        />

        {/* Default */}
        <DatePicker
          label="Default"
          value={date1}
          onChange={(val) => setDate1(val)}
        />

        {/* Success */}
        <DatePicker
          label="Success"
          state="success"
          message="Looks good"
          value={date2}
          onChange={(val) => setDate2(val)}
        />

        {/* Error */}
        <DatePicker
          label="Error"
          state="error"
          message="Invalid date"
          value={date3}
          onChange={(val) => setDate3(val)}
        />
      </div>
    </div>
  );
}
