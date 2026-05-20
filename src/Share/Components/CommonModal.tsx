import React from "react";

export const CommonCard = ({ title, children }: any) => (
  <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
    <h3 className="mb-3 text-lg font-semibold">{title}</h3>
    {children}
  </div>
);