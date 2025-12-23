"use client";

import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

type TableFooterProps = {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

export default function TableFooter({
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
}: TableFooterProps) {
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="flex items-center justify-between text-sm text-gray-600">
      {/* LEFT */}
      <p>
        Showing <b>{from}</b> to <b>{to}</b> of <b>{total}</b> results
      </p>

      {/* RIGHT */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className="border rounded px-2 py-1 disabled:opacity-50"
        >
          <ChevronLeft size={16} />
        </button>

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className="border rounded px-2 py-1 disabled:opacity-50"
        >
          <ChevronRight size={16} />
        </button>

        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="border rounded px-2 py-1"
        >
          {[5, 10, 20, 50].map((size) => (
            <option key={size} value={size}>
              {size} Entries
            </option>
          ))}
        </select>

        <button className="border rounded px-2 py-1">
          <RotateCcw size={16} />
        </button>
      </div>
    </div>
  );
}
