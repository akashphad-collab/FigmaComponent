"use client";

import { useState } from "react";
import { Search, Filter, Download, Plus } from "lucide-react";

interface TableHeaderProps {
  title: string;
  onSearch?: (value: string) => void;
  onFilterApply?: (value: string) => void;
  actionLabel?: string;
}

export default function TableHeader({
  title,
  onSearch,
  onFilterApply,
  actionLabel = "Button",
}: TableHeaderProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // applied filter
  const [appliedUser, setAppliedUser] = useState("all");

  // temp filter (toggle panel)
  const [tempUser, setTempUser] = useState("all");

  return (
    <div className="space-y-3">
      {/* HEADER */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold">{title}</h2>

        <div className="flex items-center gap-2">
          {/* SEARCH */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            <input
              placeholder="Search"
              onChange={(e) => onSearch?.(e.target.value)}
              className="pl-9 pr-3 py-2 border rounded-md text-sm bg-gray-50"
            />
          </div>

          {/* FILTER */}
          <button
            onClick={() => setIsFilterOpen((p) => !p)}
            className={`p-2 border rounded-md hover:bg-gray-100 ${
              isFilterOpen ? "bg-gray-100" : ""
            }`}
          >
            <Filter size={16} />
          </button>

          {/* EXPORT */}
          <button className="p-2 border rounded-md hover:bg-gray-100">
            <Download size={16} />
          </button>

          {/*ACTION*/}
          {/* <button className="flex items-center gap-1 bg-black text-white px-4 py-2 rounded-md text-sm">
            <Plus size={16} />
            {actionLabel}
          </button> */}
        </div>
      </div>

      {/* 🔽 FILTER TOGGLE */}
      {isFilterOpen && (
        <div className="bg-gray-50 border rounded-md p-4 space-y-4">
          {/* Filter Row */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">
              User Name
            </label>
            <select
              value={tempUser}
              onChange={(e) => setTempUser(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm bg-white"
            >
              <option value="all">All Users</option>
              <option value="User 1">User 1</option>
              <option value="User 2">User 2</option>
              <option value="User 3">User 3</option>
            </select>
          </div>

          {/* ACTIONS */}
          <div className="flex justify-end gap-3">
            <button
              onClick={() => {
                setTempUser("all");
                setAppliedUser("all");
                onFilterApply?.("all");
                setIsFilterOpen(false);
              }}
              className="px-4 py-2 text-sm border rounded-md"
            >
              Reset
            </button>

            <button
              onClick={() => {
                setAppliedUser(tempUser);
                onFilterApply?.(tempUser);
                setIsFilterOpen(false);
              }}
              className="px-4 py-2 text-sm bg-black text-white rounded-md"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
