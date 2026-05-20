import React from "react";

export const Pagination = ({ page, total, onChange }: any) => (
  <div className="flex gap-2">
    <button onClick={() => onChange(page - 1)} disabled={page === 1} className="rounded border px-3 py-1">Prev</button>
    <span className="px-3 py-1  text-sm font-semibold">{page} of {total}</span>
    
    <button onClick={() => onChange(page + 1)} disabled={page === total} className="rounded border px-3 py-1">Next</button>
  </div>
);

