import React from "react";

export const EmptyState = ({ message }: any) => (
  <div className="rounded-2xl border border-dashed border-gray-300 p-8 text-center text-gray-500">
    {message}
  </div>
);