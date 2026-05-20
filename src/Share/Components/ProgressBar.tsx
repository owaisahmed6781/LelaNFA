import React from "react";
export const ProgressBar = ({ value }: any) => (
  <div className="h-3 w-full rounded-full bg-gray-200">
    <div className="h-3 rounded-full bg-orange-500" style={{ width: `${value}%` }} />
  </div>
);
