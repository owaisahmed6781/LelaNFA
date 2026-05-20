import React from "react";

export const Tabs = ({ tabs, active, onChange }: any) => (
  <div className="flex gap-2 border-b">
    {tabs.map((tab: string) => (
      <button
        key={tab}
        onClick={() => onChange(tab)}
        className={`px-4 py-2 ${active === tab ? 'border-b-2 border-orange-500 text-orange-500' : ''}`}
      >
        {tab}
      </button>
    ))}
  </div>
);