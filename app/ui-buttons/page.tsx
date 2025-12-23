"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import Toggle from "@/components/ui/toggle";
import Checkbox from "@/components/ui/checkbox";
import Radio from "@/components/ui/radio";

export default function Page() {
  const [toggle, setToggle] = useState(false);
  const [checkA, setCheckA] = useState(false);
  const [radioValue, setRadioValue] = useState("a");

  return (
    <div className="p-6 max-w-6xl mx-auto">
    <h1 className="text-2xl font-semibold mb-6">Buttons / Toggle / Checkbox / Radio</h1>

    <div className="grid grid-cols-2 gap-6 bg-white p-10 rounded-xl shadow-sm">

      {/* Buttons */}
      <section className="space-y-3">
        <h2 className="font-semibold">Buttons</h2>
        <div className="flex flex-wrap gap-4">
          <Button>Default</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive" size="sm">Delete</Button>
          <Button variant="link">link </Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      {/* Toggle */}
      <section className="space-y-3">
        <h2 className="font-semibold">Toggle</h2>
        <Toggle checked={toggle} onChange={setToggle} />
      </section>

      {/* Checkbox */}
      <section className="space-y-3">
        <h2 className="font-semibold">Checkbox</h2>
        <Checkbox checked={checkA} onChange={setCheckA} label="Enable option" />
       
      </section>

      {/* Radio */}
      <section className="space-y-3">
        <h2 className="font-semibold">Radio</h2>
        <Radio
          name="sample"
          value="a"
          checked={radioValue === "a"}
          onChange={setRadioValue}
          label="Radio A"
        />
        <Radio
          name="sample"
          value="b"
          checked={radioValue === "b"}
          onChange={setRadioValue}
          label="Radio B"
        />
        <Radio name="sample" value="c" disabled label="Disabled" checked={false} onChange={() => {}} />
      </section>
    </div>
    </div>
  );
}
